// Vercel Serverless Function endpoint for /api/portal-sync
// Enables authenticated synchronization between staff devices and scoped read access for property owners.
// Requires SUPABASE_SERVICE_ROLE_KEY in server environment variables (fails closed if missing).

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

const ALLOWED_ORIGINS = new Set([
  'https://www.royalhaven.com.ng',
  'https://royalhaven.com.ng',
  'http://localhost:5173',
]);

const STAFF_ROLES = new Set([
  'super_admin',
  'property_manager',
  'accountant',
  'maintenance_staff',
]);

const isJwtToken = (value) => typeof value === 'string' && value.split('.').length === 3;

const getServiceHeaders = () => {
  const headers = {
    'Content-Type': 'application/json',
    apikey: SUPABASE_SERVICE_ROLE_KEY,
  };
  // Legacy service_role JWTs require Authorization: Bearer; new sb_secret_ keys authenticate via apikey alone
  if (isJwtToken(SUPABASE_SERVICE_ROLE_KEY)) {
    headers.Authorization = `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`;
  }
  return headers;
};

function applyCors(req, res) {
  const origin = req.headers.origin;
  const host = req.headers.host;

  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Authorization, Content-Type, Accept, X-Requested-With'
  );
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  if (!origin) {
    return true;
  }

  const isSameOrigin =
    host && (origin === `https://${host}` || origin === `http://${host}`);

  if (ALLOWED_ORIGINS.has(origin) || isSameOrigin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    return true;
  }

  return false;
}

async function authenticateRequest(req) {
  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return { status: 401, error: 'Missing or invalid Authorization bearer token.' };
  }

  const accessToken = authHeader.slice(7).trim();
  if (!accessToken) {
    return { status: 401, error: 'Missing access token.' };
  }

  const userRes = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!userRes.ok) {
    return { status: 401, error: 'Invalid or expired authentication token.' };
  }

  const authUser = await userRes.json();
  if (!authUser || !authUser.id) {
    return { status: 401, error: 'Unable to verify authenticated user.' };
  }

  const profileRes = await fetch(
    `${SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(authUser.id)}&select=*&limit=1`,
    { headers: getServiceHeaders() }
  );

  if (!profileRes.ok) {
    return { status: 500, error: 'Failed to verify user role profile.' };
  }

  const profiles = await profileRes.json();
  const profile = Array.isArray(profiles) ? profiles[0] : null;

  if (!profile || !profile.role) {
    return { status: 403, error: 'User profile not found or role not assigned.' };
  }

  return {
    status: 200,
    user: authUser,
    profile,
    isStaff: STAFF_ROLES.has(profile.role),
  };
}

function scopeStateForOwner(sharedState, ownerProfile) {
  if (!sharedState || typeof sharedState !== 'object') {
    return null;
  }

  const ownerEmail = (ownerProfile.email || '').toLowerCase().trim();
  const ownerId = ownerProfile.id;
  const assignedSet = new Set(
    Array.isArray(ownerProfile.assigned_properties)
      ? ownerProfile.assigned_properties
      : []
  );

  const allProperties = Array.isArray(sharedState.properties)
    ? sharedState.properties
    : [];

  const ownerProperties = allProperties.filter((prop) => {
    if (!prop) return false;
    if (assignedSet.has(prop.id)) return true;
    if (prop.ownerId && prop.ownerId === ownerId) return true;
    if (
      prop.ownerEmail &&
      prop.ownerEmail.toLowerCase().trim() === ownerEmail
    ) {
      return true;
    }
    return false;
  });

  const allowedPropertyIds = new Set(ownerProperties.map((p) => p.id));
  const belongsToOwnerProperty = (item) => {
    if (!item) return false;
    const propId = item.propertyId || item.property_id;
    return Boolean(propId && allowedPropertyIds.has(propId));
  };

  const allOwners = Array.isArray(sharedState.owners) ? sharedState.owners : [];
  const ownerRecords = allOwners.filter(
    (o) =>
      o &&
      (o.id === ownerId ||
        (o.email && o.email.toLowerCase().trim() === ownerEmail))
  );

  return {
    properties: ownerProperties,
    transactions: (Array.isArray(sharedState.transactions)
      ? sharedState.transactions
      : []
    ).filter(belongsToOwnerProperty),
    inspections: (Array.isArray(sharedState.inspections)
      ? sharedState.inspections
      : []
    ).filter(belongsToOwnerProperty),
    documents: (Array.isArray(sharedState.documents)
      ? sharedState.documents
      : []
    ).filter(belongsToOwnerProperty),
    maintenance: (Array.isArray(sharedState.maintenance)
      ? sharedState.maintenance
      : []
    ).filter(belongsToOwnerProperty),
    owners: ownerRecords,
    onboardingSubmissions: [],
    updatedAt: sharedState.updatedAt || null,
  };
}

export default async function handler(req, res) {
  const originAllowed = applyCors(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(originAllowed ? 204 : 403).end();
  }

  if (!originAllowed) {
    return res.status(403).json({
      success: false,
      error: 'Origin not allowed.',
    });
  }

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.error(
      'Portal sync configuration error: SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing.'
    );
    return res.status(500).json({
      success: false,
      error: 'Server configuration error: missing Supabase service credentials.',
    });
  }

  let auth;
  try {
    auth = await authenticateRequest(req);
  } catch (authErr) {
    console.error('Portal sync authentication error:', authErr);
    return res.status(500).json({
      success: false,
      error: 'Authentication service error.',
    });
  }

  if (auth.status !== 200) {
    return res.status(auth.status).json({
      success: false,
      error: auth.error,
    });
  }

  // GET: Retrieve latest synchronized portal state (staff: full state; property_owner: own scoped state)
  if (req.method === 'GET') {
    if (!auth.isStaff && auth.profile.role !== 'property_owner') {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions to access portal state.',
      });
    }

    try {
      const logRes = await fetch(
        `${SUPABASE_URL}/rest/v1/audit_logs?entity_type=eq.portal_state&entity_id=eq.latest&order=created_at.desc&limit=1`,
        { headers: getServiceHeaders() }
      );

      let sharedState = null;
      if (logRes.ok) {
        const logs = await logRes.json();
        if (logs && logs.length > 0 && logs[0].details) {
          sharedState = logs[0].details;
        }
      }

      if (!auth.isStaff) {
        return res.status(200).json({
          success: true,
          data: scopeStateForOwner(sharedState, auth.profile),
          profiles: [auth.profile],
          timestamp: Date.now(),
        });
      }

      let cloudProfiles = [];
      try {
        const profRes = await fetch(`${SUPABASE_URL}/rest/v1/profiles?select=*`, {
          headers: getServiceHeaders(),
        });
        if (profRes.ok) {
          cloudProfiles = await profRes.json();
        }
      } catch (profErr) {
        console.warn('Profile fetch notice:', profErr.message);
      }

      return res.status(200).json({
        success: true,
        data: sharedState,
        profiles: cloudProfiles,
        timestamp: Date.now(),
      });
    } catch (err) {
      console.error('Portal sync GET error:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  // POST: Persist updated state (staff only)
  if (req.method === 'POST') {
    if (!auth.isStaff) {
      return res.status(403).json({
        success: false,
        error: 'Staff privileges are required to modify portal state.',
      });
    }

    try {
      let payload;
      try {
        payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      } catch {
        return res.status(400).json({
          success: false,
          error: 'Invalid JSON request payload.',
        });
      }

      const {
        properties,
        transactions,
        inspections,
        documents,
        maintenance,
        owners,
        onboardingSubmissions,
        newOwner,
      } = payload || {};

      // 1. If staff registers a new owner, create/confirm their Supabase Auth account
      if (newOwner && newOwner.email) {
        try {
          const normalizedEmail = newOwner.email.toLowerCase().trim();
          const usersRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users`, {
            headers: getServiceHeaders(),
          });
          if (usersRes.ok) {
            const usersData = await usersRes.json();
            const existingUser = usersData.users?.find(
              (u) => u.email?.toLowerCase().trim() === normalizedEmail
            );

            if (existingUser) {
              if (!existingUser.email_confirmed_at) {
                await fetch(
                  `${SUPABASE_URL}/auth/v1/admin/users/${existingUser.id}`,
                  {
                    method: 'PUT',
                    headers: getServiceHeaders(),
                    body: JSON.stringify({ email_confirm: true }),
                  }
                );
              }
            } else if (newOwner.password) {
              const createRes = await fetch(
                `${SUPABASE_URL}/auth/v1/admin/users`,
                {
                  method: 'POST',
                  headers: getServiceHeaders(),
                  body: JSON.stringify({
                    email: normalizedEmail,
                    password: newOwner.password,
                    email_confirm: true,
                    user_metadata: {
                      full_name: newOwner.fullName,
                      phone: newOwner.phone,
                      role: 'property_owner',
                      bank_name: newOwner.bankName,
                      account_number: newOwner.accountNumber,
                      account_name: newOwner.accountName,
                    },
                  }),
                }
              );
              if (createRes.ok) {
                const createdData = await createRes.json();
                if (createdData?.id) {
                  await fetch(`${SUPABASE_URL}/rest/v1/profiles`, {
                    method: 'POST',
                    headers: {
                      ...getServiceHeaders(),
                      Prefer: 'resolution=merge-duplicates',
                    },
                    body: JSON.stringify({
                      id: createdData.id,
                      email: normalizedEmail,
                      full_name: newOwner.fullName,
                      phone: newOwner.phone || '',
                      role: 'property_owner',
                      bank_name: newOwner.bankName || '',
                      account_number: newOwner.accountNumber || '',
                      account_name: newOwner.accountName || newOwner.fullName,
                      assigned_properties: [],
                    }),
                  });
                }
              }
            }
          }
        } catch (authErr) {
          console.warn('Auto-confirm notice:', authErr.message);
        }
      }

      // 2. Persist full state snapshot to Supabase audit_logs
      const stateSnapshot = {
        properties: properties || [],
        transactions: transactions || [],
        inspections: inspections || [],
        documents: documents || [],
        maintenance: maintenance || [],
        owners: owners || [],
        onboardingSubmissions: onboardingSubmissions || [],
        updatedAt: new Date().toISOString(),
        updatedBy: auth.user.id,
      };

      const checkRes = await fetch(
        `${SUPABASE_URL}/rest/v1/audit_logs?entity_type=eq.portal_state&entity_id=eq.latest&limit=1`,
        { headers: getServiceHeaders() }
      );
      const existingLogs = checkRes.ok ? await checkRes.json() : [];

      if (existingLogs && existingLogs.length > 0) {
        await fetch(
          `${SUPABASE_URL}/rest/v1/audit_logs?id=eq.${existingLogs[0].id}`,
          {
            method: 'PATCH',
            headers: getServiceHeaders(),
            body: JSON.stringify({
              user_id: auth.user.id,
              details: stateSnapshot,
              created_at: new Date().toISOString(),
            }),
          }
        );
      } else {
        await fetch(`${SUPABASE_URL}/rest/v1/audit_logs`, {
          method: 'POST',
          headers: getServiceHeaders(),
          body: JSON.stringify({
            user_id: auth.user.id,
            action: 'sync_state',
            entity_type: 'portal_state',
            entity_id: 'latest',
            details: stateSnapshot,
          }),
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Portal state synchronized to cloud successfully.',
        timestamp: Date.now(),
      });
    } catch (err) {
      console.error('Portal sync POST error:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  return res.status(405).json({ success: false, error: 'Method Not Allowed' });
}
