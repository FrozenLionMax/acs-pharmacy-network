const https = require('https');
const crypto = require('crypto');

const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'acsakhil2026indexnow';
const HOST_DOMAIN = 'www.drugs.systems';

function isAllowedOrigin(origin) {
  if (!origin) return true;
  return /^https:\/\/([a-z0-9-]+\.)?drugs\.systems$/i.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
}

function timingSafeMatch(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = async (req, res) => {
  const headers = req.headers || {};
  const origin = headers.origin || '';
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin || 'https://www.drugs.systems');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Revalidate-Secret');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const query = req.query || {};
    const body = (typeof req.body === 'object' && req.body) ? req.body : {};
    const secret = query.secret || headers['x-revalidate-secret'] || body.secret || '';
    const configuredSecret = process.env.REVALIDATE_SECRET || '';
    const isProductionRuntime = Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');

    if (isProductionRuntime && !configuredSecret) {
      return res.status(503).json({ error: 'REVALIDATE_SECRET is not configured in production environment' });
    }
    if (configuredSecret && !timingSafeMatch(String(secret), configuredSecret)) {
      return res.status(401).json({ error: 'Invalid revalidation secret token' });
    }

    let rawSlug = query.slug || body.slug || '';
    if (!rawSlug && body.record) {
      rawSlug = body.record.slug || body.record.store_id || '';
    }
    const slug = rawSlug ? String(rawSlug).replace(/[^a-z0-9-]/gi, '') : '';

    const pathsToRevalidate = slug ? [`/pharmacy/${slug}`] : ['/', '/sitemap.xml'];
    const pingUrls = pathsToRevalidate.map(p => `https://${HOST_DOMAIN}${p}`);

    const indexNowStatus = await dispatchIndexNow(pingUrls).catch(() => null);
    let googleStatus = null;
    try {
      const { notifyGoogleIndexing } = require('../google_indexing.js');
      googleStatus = await notifyGoogleIndexing(pingUrls).catch((e) => ({ status: 'error', error: e.message }));
    } catch (_) {}

    const indexNowOk = typeof indexNowStatus === 'number' && indexNowStatus >= 200 && indexNowStatus < 300;
    const googleOk = !!(googleStatus && googleStatus.status === 'completed' && Array.isArray(googleStatus.results) && googleStatus.results.some(r => r.status >= 200 && r.status < 300));

    return res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      revalidatedPaths: pathsToRevalidate,
      indexNowStatus,
      googleIndexing: googleStatus,
      searchEnginesNotified: indexNowOk || googleOk
    });
  } catch (err) {
    console.error('Revalidation error:', err);
    return res.status(500).json({ error: 'Internal Revalidation Error', message: err.message });
  }
};

function dispatchIndexNow(urls) {
  return new Promise((resolve) => {
    const payload = JSON.stringify({
      host: HOST_DOMAIN,
      key: INDEXNOW_KEY,
      keyLocation: `https://${HOST_DOMAIN}/acsakhil2026indexnow.txt`,
      urlList: urls
    });

    const req = https.request({
      hostname: 'api.indexnow.org',
      path: '/IndexNow',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload)
      },
      timeout: 3000
    }, (res) => {
      resolve(res.statusCode);
    });

    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
    req.write(payload);
    req.end();
  });
}
