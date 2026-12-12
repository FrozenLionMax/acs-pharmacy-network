/**
 * ACS Enterprise Email Gateway
 *
 * Supports:
 * 1. Hostinger SMTP (smtp.hostinger.com:465) via native Node.js TLS
 * 2. Resend REST API (api.resend.com/emails) via native Node.js HTTPS
 * 3. Development / Audit simulation mode (only when live mail credentials are not configured)
 */

const https = require('https');
const tls = require('tls');

const HOSTINGER_SMTP_HOST = process.env.HOSTINGER_SMTP_HOST || 'smtp.hostinger.com';
const HOSTINGER_SMTP_PORT = parseInt(process.env.HOSTINGER_SMTP_PORT || '465', 10);
const HOSTINGER_SMTP_USER = process.env.HOSTINGER_SMTP_USER || process.env.SMTP_USER || '';
const HOSTINGER_SMTP_PASS = process.env.HOSTINGER_SMTP_PASS || process.env.SMTP_PASS || '';
const EMAIL_FROM = process.env.EMAIL_FROM || (HOSTINGER_SMTP_USER ? `"ACS Pharmacy Network" <${HOSTINGER_SMTP_USER}>` : '"ACS Pharmacy Network" <noreply@drugs.systems>');
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const API_SECRET = process.env.ACS_API_SECRET || process.env.EMAIL_API_SECRET || '';
const ALLOW_SELF_SIGNED_SMTP = process.env.SMTP_ALLOW_SELF_SIGNED === 'true';

const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map();

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function stripHeaderInjection(str) {
  return String(str == null ? '' : str).replace(/[\r\n]+/g, ' ').trim();
}

function sanitizeHttpUrl(rawUrl, fallback = 'https://www.drugs.systems/') {
  try {
    const parsed = new URL(String(rawUrl || ''));
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch (_) {}
  return fallback;
}

function isValidEmail(email) {
  if (typeof email !== 'string' || email.length > 254 || /[\r\n<>]/.test(email)) return false;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

function isAllowedOrigin(origin) {
  if (!origin) return true;
  return /^https:\/\/([a-z0-9-]+\.)?drugs\.systems$/i.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
}

function checkRateLimit(ip) {
  const key = ip || 'unknown';
  const now = Date.now();
  const entry = rateBuckets.get(key) || { count: 0, resetAt: now + RATE_WINDOW_MS };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + RATE_WINDOW_MS;
  }
  entry.count += 1;
  rateBuckets.set(key, entry);
  return entry.count <= RATE_MAX_REQUESTS;
}

function sendSmtpEmail({ to, subject, html, text }) {
  return new Promise((resolve, reject) => {
    if (!HOSTINGER_SMTP_USER || !HOSTINGER_SMTP_PASS) {
      return reject(new Error('HOSTINGER_SMTP_USER or HOSTINGER_SMTP_PASS not configured'));
    }

    const safeTo = stripHeaderInjection(to);
    const safeSubject = stripHeaderInjection(subject);
    if (!isValidEmail(safeTo)) {
      return reject(new Error('Invalid recipient email format'));
    }

    const socket = tls.connect({
      host: HOSTINGER_SMTP_HOST,
      port: HOSTINGER_SMTP_PORT,
      rejectUnauthorized: !ALLOW_SELF_SIGNED_SMTP
    });

    let step = 0;
    let settled = false;
    const finish = (err, val) => {
      if (settled) return;
      settled = true;
      if (err) reject(err);
      else resolve(val);
    };

    socket.setEncoding('utf8');
    socket.setTimeout(10000);

    socket.on('error', (err) => finish(err));
    socket.on('timeout', () => {
      socket.destroy();
      finish(new Error('SMTP socket timeout'));
    });

    socket.on('data', (data) => {
      const code = data.substring(0, 3);

      if (code === '220' && step === 0) {
        step = 1;
        socket.write('EHLO drugs.systems\r\n');
      } else if (code === '250' && step === 1) {
        step = 2;
        socket.write('AUTH LOGIN\r\n');
      } else if (code === '334' && step === 2) {
        step = 3;
        socket.write(Buffer.from(HOSTINGER_SMTP_USER).toString('base64') + '\r\n');
      } else if (code === '334' && step === 3) {
        step = 4;
        socket.write(Buffer.from(HOSTINGER_SMTP_PASS).toString('base64') + '\r\n');
      } else if (code === '235' && step === 4) {
        step = 5;
        socket.write(`MAIL FROM:<${stripHeaderInjection(HOSTINGER_SMTP_USER)}>\r\n`);
      } else if (code === '250' && step === 5) {
        step = 6;
        socket.write(`RCPT TO:<${safeTo}>\r\n`);
      } else if (code === '250' && step === 6) {
        step = 7;
        socket.write('DATA\r\n');
      } else if (code === '354' && step === 7) {
        step = 8;
        const boundary = '==ACS_BOUNDARY_' + Date.now();
        const escapedText = (text || html.replace(/<[^>]+>/g, '')).replace(/\r?\n\./g, '\r\n..');
        const escapedBodyHtml = String(html || '').replace(/\r?\n\./g, '\r\n..');
        const mimeMessage = [
          `From: ${stripHeaderInjection(EMAIL_FROM)}`,
          `To: ${safeTo}`,
          `Subject: ${safeSubject}`,
          'MIME-Version: 1.0',
          `Content-Type: multipart/alternative; boundary="${boundary}"`,
          '',
          `--${boundary}`,
          'Content-Type: text/plain; charset=UTF-8',
          'Content-Transfer-Encoding: 7bit',
          '',
          escapedText,
          '',
          `--${boundary}`,
          'Content-Type: text/html; charset=UTF-8',
          'Content-Transfer-Encoding: 7bit',
          '',
          escapedBodyHtml,
          '',
          `--${boundary}--`,
          '\r\n.\r\n'
        ].join('\r\n');

        socket.write(mimeMessage);
      } else if (code === '250' && step === 8) {
        step = 9;
        socket.write('QUIT\r\n');
        finish(null, { provider: 'Hostinger SMTP', status: 'delivered', to: safeTo, subject: safeSubject });
      } else if (code >= '400') {
        socket.destroy();
        finish(new Error(`SMTP Error [${code}]: ${data.trim()}`));
      }
    });
  });
}

function sendResendEmail({ to, subject, html, text }) {
  return new Promise((resolve, reject) => {
    if (!RESEND_API_KEY) {
      return reject(new Error('RESEND_API_KEY not configured'));
    }

    const payload = JSON.stringify({
      from: stripHeaderInjection(EMAIL_FROM),
      to: [stripHeaderInjection(to)],
      subject: stripHeaderInjection(subject),
      html,
      text
    });

    const req = https.request({
      hostname: 'api.resend.com',
      port: 443,
      path: '/emails',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Length': Buffer.byteLength(payload)
      },
      timeout: 8000
    }, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ provider: 'Resend API', status: 'delivered', response: body });
        } else {
          reject(new Error(`Resend API Error ${res.statusCode}: ${body}`));
        }
      });
    });

    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Resend API timeout')); });
    req.write(payload);
    req.end();
  });
}

function buildWelcomeCredentialsHtml({ storeName, username, password, liveUrl, slug }) {
  const safeStoreName = escapeHtml(storeName);
  const safeUsername = escapeHtml(username);
  const safePassword = escapeHtml(password);
  const safeLiveUrl = escapeHtml(sanitizeHttpUrl(liveUrl));
  const safeSlug = encodeURIComponent(String(slug || ''));

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Your Pharmacy Credentials - ${safeStoreName}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 30px 15px;">
    <tr>
      <td align="center">
        <table width="100%" max-width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0;">
          <tr>
            <td style="background: linear-gradient(135deg, #135c7e 0%, #0d3e54 100%); padding: 32px 24px; text-align: center;">
              <div style="display: inline-block; background-color: #fef3c7; color: #92400e; font-size: 11px; font-weight: 800; padding: 4px 12px; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px;">
                Official UP Pharmacy Network
              </div>
              <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 900; letter-spacing: -0.025em;">
                ${safeStoreName}
              </h1>
              <p style="color: #93c5fd; margin: 8px 0 0 0; font-size: 13px;">
                Pharmacy Live Deployment &amp; Initial Login Credentials
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 28px 24px;">
              <p style="font-size: 14px; line-height: 1.6; margin: 0 0 20px 0; color: #334155;">
                Congratulations! Your pharmacy webpage has been deployed on the <strong>Uttar Pradesh Pharmacy Compliance Network (ACS)</strong> with statutory Form 20/21 verification and real-time public medicine stock search.
              </p>
              <div style="background-color: #0f172a; border-radius: 12px; padding: 20px; margin-bottom: 24px; color: #ffffff; border: 1px solid #1e293b;">
                <div style="color: #fbbf24; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px; border-bottom: 1px solid #334155; padding-bottom: 8px;">
                  Confidential Owner Login Credentials
                </div>
                <table width="100%" cellpadding="6" cellspacing="0" style="font-size: 13px;">
                  <tr>
                    <td style="color: #94a3b8; width: 38%;">Pharmacy Name:</td>
                    <td style="color: #f8fafc; font-weight: 700;">${safeStoreName}</td>
                  </tr>
                  <tr>
                    <td style="color: #94a3b8;">Store ID / Username:</td>
                    <td style="color: #38bdf8; font-family: monospace; font-weight: 700; font-size: 14px;">${safeUsername}</td>
                  </tr>
                  <tr>
                    <td style="color: #94a3b8;">Temporary Password:</td>
                    <td style="color: #4ade80; font-family: monospace; font-weight: 700; font-size: 14px;">${safePassword}</td>
                  </tr>
                  <tr>
                    <td style="color: #94a3b8;">Public Webpage:</td>
                    <td><a href="${safeLiveUrl}" style="color: #67e8f9; text-decoration: underline; word-break: break-all;">${safeLiveUrl}</a></td>
                  </tr>
                </table>
              </div>
              <div style="text-align: center; margin: 28px 0;">
                <a href="https://www.drugs.systems/?login=true&amp;store=${safeSlug}" style="display: inline-block; background-color: #135c7e; color: #ffffff; font-size: 14px; font-weight: 800; text-decoration: none; padding: 12px 28px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                  Login to Storefront Portal &rarr;
                </a>
              </div>
              <div style="background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 14px; font-size: 12px; color: #991b1b; line-height: 1.5;">
                <strong>Security Instructions:</strong>
                <ul style="margin: 6px 0 0 0; padding-left: 20px;">
                  <li>These temporary credentials grant full administrative control over medicine pricing, stock quantities, and staff duty logs.</li>
                  <li>Please log in immediately and change this password under your Store Settings.</li>
                  <li>Never share these credentials with unauthorized staff or customers.</li>
                </ul>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 24px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11px; color: #64748b; line-height: 1.5;">
              <p style="margin: 0 0 6px 0;"><strong>Akhil Consultancy Services &bull; Uttar Pradesh Pharmacy Network</strong></p>
              <p style="margin: 0;">Automated statutory compliance notification system. If you did not register this pharmacy, please email <a href="mailto:support@drugs.systems" style="color: #135c7e;">support@drugs.systems</a>.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function buildResetPasswordHtml({ storeName, username, tempPassword, resetUrl }) {
  const safeStoreName = escapeHtml(storeName);
  const safeUsername = escapeHtml(username);
  const safeTempPassword = escapeHtml(tempPassword);
  const safeResetUrl = escapeHtml(sanitizeHttpUrl(resetUrl, 'https://www.drugs.systems/?login=true'));

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Password Reset - ${safeStoreName}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 30px 15px;">
    <tr>
      <td align="center">
        <table width="100%" max-width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0;">
          <tr>
            <td style="background: #1e293b; padding: 28px 24px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 800;">
                ACS Security: Password Reset
              </h1>
              <p style="color: #94a3b8; margin: 6px 0 0 0; font-size: 13px;">
                Pharmacy: ${safeStoreName}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 28px 24px;">
              <p style="font-size: 14px; line-height: 1.6; margin: 0 0 16px 0; color: #334155;">
                A password reset request was initiated for your pharmacy account on the Uttar Pradesh Pharmacy Network.
              </p>
              <div style="background-color: #f8fafc; border: 2px dashed #cbd5e1; border-radius: 12px; padding: 18px; text-align: center; margin: 20px 0;">
                <span style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase;">Your New Temporary Password:</span>
                <div style="font-family: monospace; font-size: 22px; font-weight: 900; color: #0284c7; letter-spacing: 2px; margin: 10px 0;">
                  ${safeTempPassword}
                </div>
                <span style="font-size: 11px; color: #94a3b8;">Username / Store ID: <strong>${safeUsername}</strong></span>
              </div>
              <div style="text-align: center; margin: 24px 0;">
                <a href="${safeResetUrl}" style="display: inline-block; background-color: #0284c7; color: #ffffff; font-size: 13px; font-weight: 800; text-decoration: none; padding: 10px 24px; border-radius: 8px;">
                  Login &amp; Update Password Now &rarr;
                </a>
              </div>
              <p style="font-size: 12px; color: #64748b; line-height: 1.5; margin: 0;">
                If you did not initiate this request, someone may be attempting to access your portal. Please contact <a href="mailto:support@drugs.systems" style="color: #0284c7;">support@drugs.systems</a> immediately.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

module.exports = async (req, res) => {
  const headers = req.headers || {};
  const origin = headers.origin || '';
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin || 'https://www.drugs.systems');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Client-Version, X-ACS-API-Token');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      service: 'ACS Enterprise Transactional Email Gateway',
      status: 'active',
      transports: {
        hostingerSmtp: {
          configured: !!(HOSTINGER_SMTP_USER && HOSTINGER_SMTP_PASS)
        },
        resend: {
          configured: !!RESEND_API_KEY
        }
      },
      timestamp: new Date().toISOString()
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (API_SECRET) {
    const authHeader = headers.authorization || headers['x-acs-api-token'] || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    if (token !== API_SECRET) {
      return res.status(401).json({ success: false, error: 'Unauthorized email dispatch request' });
    }
  }

  const clientIp = (headers['x-forwarded-for'] || '').split(',')[0].trim() || 'local';
  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({ success: false, error: 'Too many email requests. Please wait before retrying.' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch (_) {}
    }
    body = body || {};

    const action = body.action || 'welcome_credentials';
    const to = stripHeaderInjection(body.to || body.email || '');

    if (!isValidEmail(to)) {
      return res.status(400).json({ error: 'Valid recipient email address is required' });
    }

    if (action !== 'welcome_credentials' && action !== 'reset_password') {
      return res.status(400).json({ success: false, error: 'Unsupported email template action' });
    }

    let subject = '';
    let html = '';
    let text = '';

    if (action === 'welcome_credentials') {
      const storeName = stripHeaderInjection(body.storeName || 'Your Pharmacy').slice(0, 120);
      const username = stripHeaderInjection(body.username || body.adminUsername || body.slug || 'owner').slice(0, 80);
      const password = stripHeaderInjection(body.password || body.adminPassword || 'Pharma@8004').slice(0, 80);
      const slug = String(body.slug || '').replace(/[^a-z0-9-]/gi, '');
      const liveUrl = sanitizeHttpUrl(body.liveUrl || `https://www.drugs.systems/pharmacy/${slug}`);

      subject = `Credentials for ${storeName} - Uttar Pradesh Pharmacy Network`;
      html = buildWelcomeCredentialsHtml({ storeName, username, password, liveUrl, slug });
      text = `Welcome to ACS UP Pharmacy Network!\n\nStore: ${storeName}\nUsername: ${username}\nPassword: ${password}\nPublic Link: ${liveUrl}\nLogin at: https://www.drugs.systems/?login=true`;
    } else {
      const storeName = stripHeaderInjection(body.storeName || 'Your Pharmacy').slice(0, 120);
      const username = stripHeaderInjection(body.username || body.adminUsername || 'owner').slice(0, 80);
      const tempPassword = stripHeaderInjection(body.tempPassword || body.password || ('Pharma@' + Math.floor(1000 + Math.random() * 9000))).slice(0, 80);
      const resetUrl = sanitizeHttpUrl(body.resetUrl || 'https://www.drugs.systems/?login=true');

      subject = `Password Reset for ${storeName} - ACS Security`;
      html = buildResetPasswordHtml({ storeName, username, tempPassword, resetUrl });
      text = `Password Reset for ${storeName}\n\nUsername: ${username}\nTemporary Password: ${tempPassword}\nLogin: ${resetUrl}`;
    }

    const hasLiveTransport = !!((HOSTINGER_SMTP_USER && HOSTINGER_SMTP_PASS) || RESEND_API_KEY);
    let sendResult = null;
    let deliveryMode = 'live';
    const transportErrors = [];

    if (HOSTINGER_SMTP_USER && HOSTINGER_SMTP_PASS) {
      try {
        sendResult = await sendSmtpEmail({ to, subject, html, text });
      } catch (smtpErr) {
        transportErrors.push(`SMTP: ${smtpErr.message}`);
        console.warn('[Email Gateway] Hostinger SMTP dispatch failed:', smtpErr.message);
      }
    }

    if (!sendResult && RESEND_API_KEY) {
      try {
        sendResult = await sendResendEmail({ to, subject, html, text });
      } catch (resendErr) {
        transportErrors.push(`Resend: ${resendErr.message}`);
        console.warn('[Email Gateway] Resend API dispatch failed:', resendErr.message);
      }
    }

    if (!sendResult) {
      if (hasLiveTransport) {
        return res.status(502).json({
          success: false,
          error: 'All configured email transports failed',
          details: transportErrors
        });
      }
      deliveryMode = 'simulated';
      console.log(`[Email Gateway - Simulated Mode] To: ${to} | Subject: ${subject}`);
      sendResult = {
        provider: 'ACS Simulated Local Gateway',
        status: 'queued',
        note: 'Live delivery requires HOSTINGER_SMTP_USER & HOSTINGER_SMTP_PASS or RESEND_API_KEY configured in environment'
      };
    }

    return res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      action,
      recipient: to,
      subject,
      deliveryMode,
      result: sendResult
    });
  } catch (err) {
    console.error('[Email Gateway] Error:', err);
    return res.status(500).json({
      success: false,
      error: 'Failed to process email dispatch',
      message: err.message
    });
  }
};
