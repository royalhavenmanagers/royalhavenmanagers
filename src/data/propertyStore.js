import { supabaseApi } from './supabaseApi';

const STORAGE_KEY = "royalhaven_properties";

// Clean production store with zero fake listings
const DEFAULT_PROPERTIES = [];

const isDemoId = (id) => {
  if (!id) return false;
  return id.startsWith('prop-ikeja') || 
         id.startsWith('prop-magodo') || 
         id.startsWith('prop-lekki');
};

function safeSaveProperties(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (err) {
    console.warn("localStorage quota reached for properties:", err.message);
    return false;
  }
}

export const propertyStore = {
  // Synchronous read (defaults to real properties added by admin or synced from cloud)
  getProperties: () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const cleaned = parsed.filter(p => !isDemoId(p.id));
          if (cleaned.length !== parsed.length) {
            safeSaveProperties(cleaned);
          }
          return cleaned;
        }
      }
      return [];
    } catch {
      return [];
    }
  },

  // Async load that checks Supabase first, then syncs local storage
  fetchPropertiesAsync: async () => {
    if (supabaseApi.isAvailable()) {
      const cloudProps = await supabaseApi.fetchProperties();
      if (cloudProps && Array.isArray(cloudProps)) {
        safeSaveProperties(cloudProps);
        return cloudProps;
      }
    }
    return propertyStore.getProperties();
  },

  saveProperty: async (propData) => {
    const properties = propertyStore.getProperties();
    const isEditing = Boolean(propData.id);
    const generatedSlug =
      (propData.slug || propData.title || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '') || `prop-${Date.now()}`;

    let savedProp;
    let cloudSynced = false;
    if (isEditing) {
      savedProp = {
        ...propData,
        slug: generatedSlug,
        updatedAt: new Date().toISOString()
      };
      const idx = properties.findIndex(p => p.id === propData.id);
      if (idx !== -1) {
        properties[idx] = savedProp;
      } else {
        properties.unshift(savedProp);
      }
      safeSaveProperties(properties);

      if (supabaseApi.isAvailable()) {
        cloudSynced = Boolean(await supabaseApi.updateProperty(savedProp));
      }
    } else {
      const newId = `prop-${Date.now()}`;
      savedProp = {
        ...propData,
        id: newId,
        slug: generatedSlug || newId,
        createdAt: new Date().toISOString()
      };
      properties.unshift(savedProp);
      safeSaveProperties(properties);

      if (supabaseApi.isAvailable()) {
        cloudSynced = Boolean(await supabaseApi.insertProperty(savedProp));
      }
    }

    return { property: savedProp, cloudSynced };
  },

  deleteProperty: async (id) => {
    let properties = propertyStore.getProperties();
    properties = properties.filter(p => p.id !== id);
    safeSaveProperties(properties);

    let cloudSynced = false;
    if (supabaseApi.isAvailable()) {
      cloudSynced = Boolean(await supabaseApi.deleteProperty(id));
    }
    return { deleted: true, cloudSynced };
  }
};
