// Vercel Serverless Function: /api/password-reset
// Staff password recovery that does NOT depend on Supabase's built-in SMTP
// (which only delivers to project team members and is heavily rate limited).
// Flow: verify email belongs to a staff profile -> generate a Supabase recovery token
// -> email a branded link through Resend (verified domain royalhaven.com.ng).
import { resolveEmailSender } from '../server/apiHandler.js';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const SITE_URL = 'https://www.royalhaven.com.ng';

const ALLOWED_ORIGINS = new Set([
  'https://www.royalhaven.com.ng',
  'https://royalhaven.com.ng',
  'http://localhost:5173',
  'http://localhost:5000',
]);

const STAFF_ROLES = new Set(['super_admin', 'property_manager', 'accountant', 'maintenance_staff']);

const hits = new Map();
function rateLimited(key, max, windowMs) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}

const serviceHeaders = () => {
  const headers = { apikey: SERVICE_KEY, 'Content-Type': 'application/json' };
  if (SERVICE_KEY.split('.').length === 3) headers.Authorization = `Bearer ${SERVICE_KEY}`;
  return headers;
};

const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export default async function handler(req, res) {
  const origin = req.headers?.origin || '';
  const host = req.headers?.host || '';
  const sameOrigin = origin && host && (origin === `https://${host}` || origin === `http://${host}`);
  if (origin && (ALLOWED_ORIGINS.has(origin) || sameOrigin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  if (origin && !(ALLOWED_ORIGINS.has(origin) || sameOrigin)) {
    return res.status(403).json({ success: false, error: 'Origin not allowed.' });
  }

  if (!SUPABASE_URL || !SERVICE_KEY || !process.env.RESEND_API_KEY) {
    console.error('password-reset: missing SUPABASE or RESEND configuration');
    return res.status(500).json({ success: false, error: 'Password reset is temporarily unavailable.' });
  }

  let email = '';
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    email = String(body.email || '').trim().toLowerCase();
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid request.' });
  }
  if (!email || !email.includes('@') || email.length > 254) {
    return res.status(400).json({ success: false, error: 'Enter a valid staff email address.' });
  }

  const ip = (req.headers?.['x-forwarded-for'] || '').toString().split(',')[0].trim() || 'unknown';
  if (rateLimited(`ip:${ip}`, 8, 10 * 60 * 1000) || rateLimited(`email:${email}`, 3, 10 * 60 * 1000)) {
    return res.status(429).json({
      success: false,
      error: 'Too many reset requests. Please wait 10 minutes and try again.',
    });
  }

  // Always answer with the same generic success so this endpoint cannot be used to discover staff emails.
  const genericOk = () =>
    res.status(200).json({
      success: true,
      message: `If ${email} belongs to a Royal Haven staff account, a reset link has been sent. Check your inbox and spam folder.`,
    });

  try {
    const profRes = await fetch(
      `${SUPABASE_URL}/rest/v1/profiles?email=ilike.${encodeURIComponent(email)}&select=id,role,full_name&limit=1`,
      { headers: serviceHeaders() }
    );
    const profiles = profRes.ok ? await profRes.json() : [];
    const profile = Array.isArray(profiles) ? profiles[0] : null;
    if (!profile || !STAFF_ROLES.has(profile.role)) return genericOk();

    const linkRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/generate_link`, {
      method: 'POST',
      headers: serviceHeaders(),
      body: JSON.stringify({ type: 'recovery', email }),
    });
    if (!linkRes.ok) {
      console.error('password-reset generate_link failed:', linkRes.status, await linkRes.text());
      return res.status(502).json({ success: false, error: 'Could not create a reset link. Please try again shortly.' });
    }
    const linkData = await linkRes.json();
    const tokenHash = linkData.hashed_token || linkData.properties?.hashed_token;
    if (!tokenHash) {
      console.error('password-reset: generate_link returned no hashed_token');
      return res.status(502).json({ success: false, error: 'Could not create a reset link. Please try again shortly.' });
    }

    const resetUrl = `${SITE_URL}/admin?token_hash=${encodeURIComponent(tokenHash)}&type=recovery`;
    const name = profile.full_name ? esc(profile.full_name.trim().split(' ')[0]) : 'there';

    const html = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
        <div style="background:#0F172A;padding:24px;text-align:center;border-bottom:3px solid #8A6218;">
          <h1 style="color:#F8FAFC;margin:0;font-size:20px;font-family:Georgia,serif;">Royal Haven Realty &amp; Property Managers Ltd.</h1>
          <p style="color:#CBD5E1;font-size:13px;margin:6px 0 0 0;">Staff Portal Password Reset</p>
        </div>
        <div style="padding:28px;color:#1e293b;">
          <p style="font-size:16px;line-height:1.6;margin-top:0;">Hello ${name},</p>
          <p style="font-size:16px;line-height:1.6;">We received a request to reset the password for your Royal Haven staff account. Tap the button below to choose a new password.</p>
          <p style="text-align:center;margin:28px 0;">
            <a href="${resetUrl}" style="display:inline-block;background:#8A6218;color:#ffffff;text-decoration:none;font-weight:600;font-size:16px;padding:14px 28px;border-radius:10px;">Reset my password</a>
          </p>
          <p style="font-size:14px;line-height:1.6;color:#475569;">This link expires in 1 hour and works once. If you did not request it, you can safely ignore this email; your password will not change.</p>
          <p style="font-size:13px;line-height:1.6;color:#64748b;word-break:break-all;">Button not working? Paste this link into your browser:<br>${esc(resetUrl)}</p>
        </div>
      </div>`;

    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: resolveEmailSender(process.env),
        to: [email],
        subject: 'Reset your Royal Haven staff password',
        html,
      }),
    });
    if (!mailRes.ok) {
      console.error('password-reset Resend error:', mailRes.status, await mailRes.text());
      return res.status(502).json({
        success: false,
        error: 'We could not send the reset email right now. Please try again or contact the site administrator.',
      });
    }
    return genericOk();
  } catch (err) {
    console.error('password-reset error:', err);
    return res.status(500).json({ success: false, error: 'Password reset is temporarily unavailable.' });
  }
}
