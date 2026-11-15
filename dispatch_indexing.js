const fs = require('fs');
const path = require('path');
const https = require('https');

const dataCode = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8');
const storesMatch = dataCode.match(/["']?slug["']?:\s*["']([^"']+)["']/g) || [];
const slugs = storesMatch.map(s => s.replace(/.*["']([^"']+)["']$/, '$1'));

const canonicalUrls = [
  "https://www.drugs.systems/",
  ...slugs.map(slug => `https://www.drugs.systems/pharmacy/${slug}`)
];

const payload = {
  host: "www.drugs.systems",
  key: "drugs-systems-indexnow-key-2026",
  keyLocation: "https://www.drugs.systems/acsakhil2026indexnow.txt",
  urlList: canonicalUrls
};

const engines = [
  { name: 'IndexNow Central Hub', hostname: 'api.indexnow.org', path: '/indexnow' },
  { name: 'Microsoft Bing', hostname: 'www.bing.com', path: '/indexnow' },
  { name: 'Yandex Search', hostname: 'yandex.com', path: '/indexnow' }
];

const postData = JSON.stringify(payload);

console.log(`Starting Instant Multi-Engine Indexing for all ${payload.urlList.length} URLs across 6 deployed pharmacies...`);

engines.forEach(eng => {
  const req = https.request({
    hostname: eng.hostname,
    port: 443,
    path: eng.path,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(postData)
    }
  }, res => {
    let body = '';
    res.on('data', d => { body += d; });
    res.on('end', () => {
      console.log(`[${eng.name}] -> HTTP Status: ${res.statusCode} ${res.statusCode === 200 || res.statusCode === 202 ? '(SUCCESS: Accepted into crawler queue)' : ''}`);
    });
  });

  req.on('error', e => {
    console.error(`[${eng.name}] Error:`, e.message);
  });

  req.write(postData);
  req.end();
});
