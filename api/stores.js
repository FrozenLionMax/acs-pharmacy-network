const https = require('https');

const MASTER_BLOB_ID = 'e7864462-7c2f-42f6-8ff1-297d7a98d912';
const MASTER_BLOB_URL = `https://superjsonblob.com/api/jsonBlob/${MASTER_BLOB_ID}`;
const SUPABASE_URL = process.env.ACS_SUPABASE_URL || 'https://zcvhhfqnhbwpseowfnbr.supabase.co';
const SUPABASE_KEY = process.env.ACS_SUPABASE_ANON_KEY || 'sb_publishable_ieFq5bk-rn8Z3rbCHC31Ng_0QMLW4U1';
const API_SECRET = process.env.ACS_API_SECRET || '';

function isAllowedOrigin(origin) {
  if (!origin) return true;
  return /^https:\/\/([a-z0-9-]+\.)?drugs\.systems$/i.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
}

function sanitizePublicStore(store) {
  if (!store || typeof store !== 'object') return store;
  const { pin, adminPassword, admin_password, adminUsername, admin_username, ...safeStore } = store;
  if (Array.isArray(safeStore.staff)) {
    safeStore.staff = safeStore.staff.map((st) => {
      const { aadhaarNo, aadhaarNumber, aadhaar_no, ...safeStaff } = st;
      return safeStaff;
    });
  }
  return safeStore;
}

module.exports = async (req, res) => {
  const headers = req.headers || {};
  const origin = headers.origin || '';
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin || 'https://www.drugs.systems');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Client-Version, X-ACS-API-Token');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    try {
      try {
        const sbData = await fetchFromSupabase();
        if (sbData && Array.isArray(sbData.stores) && sbData.stores.length > 0) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          res.setHeader('X-Data-Backend', 'Supabase-PostgreSQL');
          return res.status(200).json({
            ...sbData,
            stores: sbData.stores.map(sanitizePublicStore)
          });
        }
      } catch (sbErr) {
        console.warn('Supabase fetch failed, falling back to SuperJSONBlob:', sbErr.message);
      }

      const data = await fetchFromBlob();
      const safeData = data && Array.isArray(data.stores)
        ? { ...data, stores: data.stores.map(sanitizePublicStore) }
        : data;
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('X-Data-Backend', 'SuperJSONBlob-Fallback');
      return res.status(200).json(safeData);
    } catch (err) {
      console.error('Error fetching stores:', err);
      return res.status(500).json({ error: 'Failed to fetch stores from cloud database' });
    }
  }

  if (req.method === 'POST' || req.method === 'PUT') {
    if (API_SECRET) {
      const authHeader = headers.authorization || headers['x-acs-api-token'] || '';
      const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
      if (token !== API_SECRET) {
        return res.status(401).json({ error: 'Unauthorized cloud sync write request' });
      }
    }

    try {
      let body = req.body;
      if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch (_) {}
      }
      if (!body) {
        return res.status(400).json({ error: 'No data provided' });
      }

      const storesList = Array.isArray(body.stores) ? body.stores : (Array.isArray(body) ? body : []);
      if (!storesList || storesList.length === 0) {
        return res.status(400).json({ error: 'Invalid stores payload' });
      }

      const validStores = storesList.every(s => s && typeof s.id === 'string' && typeof s.slug === 'string' && typeof s.name === 'string');
      if (!validStores) {
        return res.status(400).json({ error: 'Malformed store record in payload' });
      }

      const payload = {
        version: '2.0.0',
        networkName: 'ACS Uttar Pradesh Pharmacy Network',
        lastModified: new Date().toISOString(),
        modifiedBy: body.modifiedBy || 'authorized_pharmacist',
        stores: storesList
      };

      await putToBlob(payload);
      return res.status(200).json({ success: true, lastModified: payload.lastModified, storeCount: payload.stores.length });
    } catch (err) {
      console.error('Error updating stores:', err);
      return res.status(500).json({ error: 'Failed to update stores in cloud sync' });
    }
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
};

function fetchFromSupabase() {
  return new Promise((resolve, reject) => {
    const fullUrl = `${SUPABASE_URL}/rest/v1/stores?select=*,medicine_stocks(*),staff_members(*),transactions(*)`;
    const parsed = new URL(fullUrl);
    const req = https.get({
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`
      },
      timeout: 4000
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            const rawStores = JSON.parse(body);
            if (Array.isArray(rawStores) && rawStores.length > 0) {
              const mapped = rawStores.map(s => {
                const txns = (s.transactions || []).map(t => ({
                  id: t.id,
                  invoiceNo: t.invoice_no,
                  date: t.created_at,
                  patientName: t.patient_name || '',
                  docName: t.doctor_name || '',
                  medId: t.med_id || '',
                  medName: t.med_name || t.items_summary || '',
                  quantity: t.quantity || 1,
                  mrp: parseFloat(t.mrp || 0),
                  subtotal: parseFloat(t.subtotal || 0),
                  tax: parseFloat(t.tax || 0),
                  totalBill: parseFloat(t.total_bill || t.amount || 0),
                  mode: t.payment_mode || 'Cash'
                }));
                const revData = (s.revenue_data && typeof s.revenue_data === 'object') ? { ...s.revenue_data } : { todaySales: 0, monthlyGross: 0 };
                if (txns.length > 0 && (!Array.isArray(revData.transactions) || revData.transactions.length === 0)) {
                  revData.transactions = txns;
                }
                return {
                  id: s.id,
                  slug: s.slug,
                  subdomain: s.subdomain || '',
                  customDomain: s.custom_domain || (s.slug_aliases && s.slug_aliases.find((a) => a && a.includes(".") && !a.endsWith(".drugs.systems") && !a.endsWith(".local"))) || "",
                  slugAliases: s.slug_aliases || [],
                  alternateNames: s.alternate_names || [],
                  name: s.name,
                  district: s.district,
                  city: s.city,
                  address: s.address,
                  mapsUrl: s.maps_url,
                  phone: s.phone,
                  whatsapp: s.whatsapp,
                  email: s.email,
                  ownerName: s.owner_name,
                  ownerPhotoUrl: s.owner_photo_url || '',
                  license20: s.license20,
                  license21: s.license21,
                  gstin: s.gstin,
                  establishedYear: s.established_year,
                  operatingHours: s.operating_hours,
                  is24x7: s.is_24x7,
                  isViewOnly: Boolean(s.is_view_only),
                  photoUrl: s.photo_url,
                  galleryPhotos: s.gallery_photos || [],
                  customServices: s.custom_services || [],
                  extraNotes: s.extra_notes || '',
                  status: s.status || 'Active',
                  rating: parseFloat(s.rating || 4.9),
                  stocks: (s.medicine_stocks || []).map(m => ({
                    id: m.id,
                    name: m.name,
                    saltName: m.salt_name,
                    manufacturer: m.manufacturer,
                    batchNo: m.batch_no,
                    expiryDate: m.expiry_date,
                    quantity: m.quantity,
                    unit: m.unit,
                    purchaseRate: parseFloat(m.purchase_rate || 0),
                    mrp: parseFloat(m.mrp || 0),
                    freeScheme: m.free_scheme || '',
                    schedule: m.schedule || 'Non-Schedule / OTC',
                    rackLocation: m.rack_location || 'Rack A-01',
                    minAlertThreshold: m.min_alert_threshold || 15
                  })),
                  staff: (s.staff_members || []).map(st => ({
                    id: st.id,
                    name: st.name,
                    role: st.role,
                    uppcRegNo: st.uppc_reg_no,
                    qualification: st.qualification,
                    regDate: st.reg_date,
                    validUpto: st.valid_upto,
                    phone: st.phone,
                    shift: st.shift,
                    address: st.address || '',
                    status: st.status || 'Active',
                    dutyCheckInTime: st.duty_check_in_time || '',
                    isRegisteredPharmacist: st.is_registered_pharmacist,
                    isAadhaarVerified: st.is_aadhaar_verified,
                    isOnDuty: st.is_on_duty,
                    avatarUrl: st.avatar_url
                  })),
                  revenueData: revData
                };
              });
              mapped.sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: 'base' }));
              const maxTs = rawStores.reduce((acc, st) => {
                const t = new Date(st.updated_at || st.created_at || 0).getTime();
                return t > acc ? t : acc;
              }, 0);
              resolve({
                version: '2.0.0',
                networkName: 'ACS Uttar Pradesh Pharmacy Network',
                source: 'supabase_postgresql',
                lastModified: maxTs ? new Date(maxTs).toISOString() : new Date().toISOString(),
                stores: mapped
              });
              return;
            }
          } catch (e) {
            return reject(e);
          }
        }
        reject(new Error(`Supabase returned HTTP ${res.statusCode}: ${body}`));
      });
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('Supabase request timeout')); });
    req.on('error', reject);
  });
}

function fetchFromBlob() {
  return new Promise((resolve, reject) => {
    https.get(MASTER_BLOB_URL, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

function putToBlob(data) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(data);
    const parsed = new URL(MASTER_BLOB_URL);
    const req = https.request({
      hostname: parsed.hostname,
      path: parsed.pathname,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(body);
        } else {
          reject(new Error(`SuperJSONBlob returned HTTP ${res.statusCode}: ${body}`));
        }
      });
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}
