// Vercel Serverless Function endpoint for /api/contact
import { handleContactSubmission } from '../server/apiHandler.js';

const ALLOWED_ORIGINS = new Set([
  'https://www.royalhaven.com.ng',
  'https://royalhaven.com.ng',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://localhost:5000',
]);

export default async function handler(req, res) {
  const origin = req.headers?.origin || '';
  const host = req.headers?.host || '';
  const isSameOrigin = Boolean(
    origin && host && (origin === `https://${host}` || origin === `http://${host}`)
  );

  if (origin && (ALLOWED_ORIGINS.has(origin) || isSameOrigin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const result = await handleContactSubmission(body || {}, process.env);
    return res.status(result.status || 200).json(result.body || { success: true });
  } catch (err) {
    console.error('Contact API Handler Error:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}
