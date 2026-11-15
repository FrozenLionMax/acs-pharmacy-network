const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const BASE_ORIGIN = process.env.INDEXING_BASE_ORIGIN || 'https://www.drugs.systems';
const HOST_DOMAIN = 'www.drugs.systems';
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'drugs-systems-indexnow-key-2026';
const SECRETS_KEY_FILE = path.join(__dirname, '..', 'config', 'secrets', 'google-service-account.json');
const LEGACY_KEY_FILE = path.join(__dirname, '..', 'google-service-account.json');

function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function getGoogleCredentials() {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_KEY) {
    try {
      return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
    } catch (e) {
      console.warn('[Indexing API] Failed to parse GOOGLE_SERVICE_ACCOUNT_KEY env:', e.message);
    }
  }
  if (fs.existsSync(SECRETS_KEY_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(SECRETS_KEY_FILE, 'utf8'));
    } catch (e) {
      console.warn('[Indexing API] Failed to read SECRETS_KEY_FILE:', e.message);
    }
  }
  if (fs.existsSync(LEGACY_KEY_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(LEGACY_KEY_FILE, 'utf8'));
    } catch (e) {
      console.warn('[Indexing API] Failed to read LEGACY_KEY_FILE:', e.message);
    }
  }
  return null;
}

function getGoogleAccessToken(credentials) {
  return new Promise((resolve, reject) => {
    const now = Math.floor(Date.now() / 1000);
    const header = { alg: 'RS256', typ: 'JWT' };
    const claimSet = {
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/indexing',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now
    };

    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedClaimSet = base64UrlEncode(JSON.stringify(claimSet));
    const signatureInput = `${encodedHeader}.${encodedClaimSet}`;

    const signer = crypto.createSign('RSA-SHA256');
    signer.update(signatureInput);
    const signature = signer.sign(credentials.private_key, 'base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

    const jwt = `${signatureInput}.${signature}`;
    const postData = `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${jwt}`;

    const req = https.request({
      hostname: 'oauth2.googleapis.com',
      port: 443,
      path: '/token',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      },
      timeout: 6000
    }, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          if (parsed.access_token) {
            resolve(parsed.access_token);
          } else {
            reject(new Error(parsed.error_description || parsed.error || body));
          }
        } catch (e) {
          reject(new Error(`OAuth parse error: ${body}`));
        }
      });
    });

    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('OAuth token request timeout')); });
    req.write(postData);
    req.end();
  });
}

function publishUrlToGoogle(accessToken, url, action = 'URL_UPDATED') {
  return new Promise((resolve) => {
    const payload = JSON.stringify({
      url: url,
      type: action
    });

    const req = https.request({
      hostname: 'indexing.googleapis.com',
      port: 443,
      path: '/v3/urlNotifications:publish',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
        'Content-Length': Buffer.byteLength(payload)
      },
      timeout: 6000
    }, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ url, status: res.statusCode, body: parsed });
        } catch (e) {
          resolve({ url, status: res.statusCode, body });
        }
      });
    });

    req.on('error', (err) => resolve({ url, status: 0, error: err.message }));
    req.on('timeout', () => { req.destroy(); resolve({ url, status: 408, error: 'Request timeout' }); });
    req.write(payload);
    req.end();
  });
}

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
      port: 443,
      path: '/IndexNow',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload)
      },
      timeout: 4000
    }, (res) => {
      resolve(res.statusCode);
    });

    req.on('error', (e) => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
    req.write(payload);
    req.end();
  });
}

function triggerDeployHook() {
  if (!process.env.VERCEL_DEPLOY_HOOK_URL) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const url = new URL(process.env.VERCEL_DEPLOY_HOOK_URL);
      const req = https.request({
        hostname: url.hostname,
        port: 443,
        path: url.pathname + url.search,
        method: 'POST',
        timeout: 5000
      }, (res) => {
        resolve(res.statusCode);
      });
      req.on('error', () => resolve(null));
      req.on('timeout', () => { req.destroy(); resolve(null); });
      req.end();
    } catch (_) {
      resolve(null);
    }
  });
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Client-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    const creds = getGoogleCredentials();
    return res.status(200).json({
      status: 'active',
      service: 'ACS Enterprise Realtime Indexing Gateway',
      googleIndexingApi: creds ? { configured: true, clientEmail: creds.client_email } : { configured: false },
      indexNow: { configured: true, host: HOST_DOMAIN, keyConfigured: !!INDEXNOW_KEY },
      currentTime: new Date().toISOString()
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch (_) {}
    }
    body = body || {};

    const slug = body.slug || (body.store && body.store.slug);
    const storeName = body.storeName || (body.store && body.store.name) || slug || 'Unknown Pharmacy';
    const action = body.action || 'URL_UPDATED';

    let urlsToPublish = [];
    if (Array.isArray(body.urls) && body.urls.length > 0) {
      urlsToPublish = body.urls;
    } else if (slug) {
      urlsToPublish = [
        `${BASE_ORIGIN}/pharmacy/${slug}`,
        `${BASE_ORIGIN}/`
      ];
    } else {
      // Default to all active stores from data.js
      try {
        const dataCode = fs.readFileSync(path.join(__dirname, '..', 'data.js'), 'utf8');
        const storesMatch = dataCode.match(/["']?slug["']?:\s*["']([^"']+)["']/g) || [];
        const slugs = storesMatch.map(s => s.replace(/.*["']([^"']+)["']$/, '$1'));
        urlsToPublish = [
          `${BASE_ORIGIN}/`,
          ...slugs.map(s => `${BASE_ORIGIN}/pharmacy/${s}`)
        ];
      } catch (_) {
        urlsToPublish = [`${BASE_ORIGIN}/`];
      }
    }

    // 1. Dispatch Google Indexing API
    let googleResults = [];
    let googleError = null;
    const creds = getGoogleCredentials();

    if (creds && creds.client_email && creds.private_key) {
      try {
        const accessToken = await getGoogleAccessToken(creds);
        for (const url of urlsToPublish) {
          const r = await publishUrlToGoogle(accessToken, url, action);
          googleResults.push(r);
        }
      } catch (err) {
        googleError = err.message;
      }
    } else {
      googleError = 'No valid Google Service Account credentials found in environment or disk';
    }

    // 2. Dispatch IndexNow (Bing / Yandex / Seznam)
    const indexNowStatus = await dispatchIndexNow(urlsToPublish);

    // 3. Trigger Edge Cache Revalidation if supported
    const revalidatedPaths = [];
    if (typeof res.revalidate === 'function' && slug) {
      try {
        await res.revalidate(`/pharmacy/${slug}`);
        revalidatedPaths.push(`/pharmacy/${slug}`);
      } catch (_) {}
    }

    // 4. Trigger build hook if configured
    const deployHookStatus = await triggerDeployHook();

    return res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      storeName: storeName,
      slug: slug || null,
      urlsDispatched: urlsToPublish,
      googleIndexing: {
        configured: !!creds,
        success: !googleError,
        results: googleResults,
        error: googleError
      },
      indexNow: {
        dispatched: true,
        statusCode: indexNowStatus
      },
      revalidation: {
        paths: revalidatedPaths
      },
      deployHookTriggered: deployHookStatus ? true : false
    });
  } catch (err) {
    console.error('[Indexing API] Unhandled error:', err);
    return res.status(500).json({
      success: false,
      error: 'Indexing dispatch error',
      message: err.message
    });
  }
};
