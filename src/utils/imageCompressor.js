// Mobile-safe, memory-efficient browser image compressor using createObjectURL + Canvas
// Targets <= 140 KB base64 output so uploads never exceed localStorage or Vercel/Supabase limits

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i;

export function isImageFile(file) {
  if (!file) return false;
  if (file.type && file.type.startsWith('image/')) return true;
  if (file.name && IMAGE_EXT_REGEX.test(file.name)) return true;
  return false;
}

function encodeCanvas(img, maxWidth, quality) {
  const canvas = document.createElement('canvas');
  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;

  if (width > maxWidth) {
    height = Math.round((height * maxWidth) / width);
    width = maxWidth;
  }

  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // Prefer WebP for smaller size, fallback to JPEG on older Safari/WebViews
  let dataUrl = canvas.toDataURL('image/webp', quality);
  if (!dataUrl || !dataUrl.startsWith('data:image/webp')) {
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }
  return dataUrl;
}

export const compressImageFile = (file, maxWidth = 1080, quality = 0.78) => {
  return new Promise((resolve, reject) => {
    if (!isImageFile(file)) {
      return reject(new Error('Please select a valid image file (JPG, PNG, or WebP).'));
    }

    if (file.size > 25 * 1024 * 1024) {
      return reject(new Error('Image is larger than 25 MB. Please choose a smaller photo.'));
    }

    const objectUrl = typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(file) : null;
    const cleanup = () => {
      if (objectUrl) {
        try {
          URL.revokeObjectURL(objectUrl);
        } catch {
          // no-op
        }
      }
    };

    const loadImage = (src) => {
      const img = new Image();
      img.onload = () => {
        try {
          let dataUrl = encodeCanvas(img, maxWidth, quality);
          // Adaptive second pass if still large for localStorage/Postgres base64 storage
          if (dataUrl.length > 180_000) {
            dataUrl = encodeCanvas(img, Math.min(maxWidth, 820), 0.65);
          }
          if (dataUrl.length > 180_000) {
            dataUrl = encodeCanvas(img, 640, 0.58);
          }
          cleanup();
          resolve(dataUrl);
        } catch (err) {
          cleanup();
          reject(err);
        }
      };
      img.onerror = () => {
        cleanup();
        reject(
          new Error(
            'Could not process this image format. If uploading an iPhone HEIC photo, please save or share it as JPG/PNG first.'
          )
        );
      };
      img.src = src;
    };

    if (objectUrl) {
      loadImage(objectUrl);
    } else {
      const reader = new FileReader();
      reader.onload = (event) => loadImage(event.target.result);
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    }
  });
};
