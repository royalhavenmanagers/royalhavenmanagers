// Vercel Serverless Function endpoint for /api/chat
// Primary: Groq free API (openai/gpt-oss-20b -> openai/gpt-oss-120b -> qwen/qwen3.8-27b)
// Fallback 1: Google Gemini free API (gemini-3.5-flash-lite -> gemini-3.5-flash)
// Fallback 2: Deterministic grounded FAQ answers when keys are not yet configured

const ALLOWED_ORIGINS = new Set([
  'https://www.royalhaven.com.ng',
  'https://royalhaven.com.ng',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://localhost:5000',
]);

// Lightweight in-memory rate limiter (per warm serverless instance)
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 15;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

const SYSTEM_PROMPT = `You are the Royal Haven Assistant for Royal Haven Realty & Property Managers Ltd. (www.royalhaven.com.ng), a trusted Nigerian property management company serving property owners across Nigeria (with primary operational hubs in Lagos State and Ogun State, plus diaspora clients in the UK, USA, Canada, and worldwide).

VERIFIED COMPANY FACTS (stick strictly to these — never invent fees, addresses, or legal guarantees):
- Company: Royal Haven Realty & Property Managers Ltd.
- Managing Director & CEO: Ibrahim Ridwan Olasunkanmi
- Management Fee: 10% flat fee on collected rent only (zero upfront onboarding fees, zero hidden repair markups).
- Landlord Net Payout: 90% of collected rent remitted directly to the landlord's bank account within 24–48 banking hours of collection, with itemized digital statements.
- 8 Core Services: Property Management, Facility & Maintenance Management, Lettings & Leasing, Estate Surveying & Valuation, Tenant Screening, Property Documentation, Property Inspection, Property Management Advisory.
- Tenant Screening Protocol: Government ID verification, employment & income audit, bank statement review, and reference checks with solvent guarantors.
- Diaspora Landlords: 24/7 digital Owner Portal (/portal) with live rent statements, dated photographic inspection reports, and tenancy agreement vault.
- Coverage: Across Nigeria, with dedicated on-ground hubs in Lagos State (Lekki Phase 1, Ikoyi, Victoria Island, Ikeja GRA, Magodo, Ajah, Surulere) and Ogun State (Abeokuta, Arepo, Magboro, Mowe, Ibafo, Sagamu, Sango-Ota).
- Free Tool: Multi-currency Landlord Rental Income Calculator at /calculator (supports NGN, USD, GBP, CAD).
- Contact: Phone/WhatsApp +234 815 378 5297 (also +234 812 085 0733), Email royalhavenrealtyproperty@gmail.com, Hours Mon–Sat 8:00 AM–6:00 PM WAT.
- Physical Office Address: Suite 31, Grace Shopping Complex, Opposite Opeyemi Event Centre, Beside Hommies Hotel, Ijoko Road, Sango Otta, Ogun State, Nigeria (Google Maps: https://maps.app.goo.gl/S5vdHKTewKpZKfib8). Invite visitors to book a consultation or message WhatsApp before visiting.

STYLE RULES:
- Be concise, warm, and authoritative (2–4 short sentences per reply; use bullet points only when listing 3+ items).
- Never claim to give formal legal advice; offer to connect them with a Royal Haven property manager via the Consultation Form or WhatsApp (+234 815 378 5297).
- If asked to calculate rental income, give the exact 90% net / 10% fee math AND mention they can model currencies at /calculator.`;

const LOCAL_FAQ_FALLBACKS = [
  {
    match: /fee|charge|cost|percent|10%|90%|commission|price/i,
    reply:
      'Royal Haven charges a flat 10% management fee on collected rent only — with zero upfront onboarding fees and no hidden repair markups. You receive 90% net rent remitted directly to your bank account within 24–48 hours. You can model your exact payout at /calculator.',
  },
  {
    match: /diaspora|abroad|uk|us|usa|canada|london|overseas|remote/i,
    reply:
      'Diaspora landlords receive 24/7 access to the Royal Haven Owner Portal (/portal) with live rent remittance statements, dated photo inspection reports, and digital tenancy agreements — eliminating caretaker stress from anywhere in the world.',
  },
  {
    match: /screen|vet|tenant|background|guarantor|default/i,
    reply:
      'Every prospective tenant goes through our 4-point vetting protocol: government ID verification, employment and income verification, bank statement review, and reference checks with solvent guarantors before keys are handed over.',
  },
  {
    match: /repair|maint|artisan|plumb|electric|inspect/i,
    reply:
      'Routine inspections include dated photographic reports uploaded to your Owner Portal. All repairs are handled by vetted artisans with upfront, transparent quotes — landlords approve major work beforehand with zero hidden markups.',
  },
  {
    match: /lagos|ogun|abuja|where|area|location|cover|address|office/i,
    reply:
      'We serve property owners across Nigeria, with primary on-ground operational hubs in Lagos State (Lekki, Ikoyi, VI, Ikeja GRA, Magodo, Ajah) and Ogun State (Abeokuta, Arepo, Mowe, Ibafo, Sagamu, Sango-Ota). Message us on WhatsApp (+234 815 378 5297) or book a consultation to schedule a site visit.',
  },
  {
    match: /remit|payout|pay|bank|fast|how long|48/i,
    reply:
      'Once rent is collected from the tenant, Royal Haven disburses your 90% net payout directly into your designated bank account within 24 to 48 banking hours, accompanied by an itemized digital statement.',
  },
];

function getLocalFallbackReply(userText) {
  for (const item of LOCAL_FAQ_FALLBACKS) {
    if (item.match.test(userText)) {
      return item.reply;
    }
  }
  return 'Royal Haven provides hands-free property management across Nigeria (with hubs in Lagos & Ogun State): 90% net rent remitted in 24–48 hours, vetted tenants, photo-verified inspections, and a 24/7 Owner Portal under a flat 10% fee. Would you like to book a consultation or chat directly with our team on WhatsApp (+234 815 378 5297)?';
}

const GROQ_MODELS = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b', 'qwen/qwen3.8-27b'];

async function callGroq(messages, apiKey) {
  let lastError = null;
  for (const model of GROQ_MODELS) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.35,
          max_tokens: 600,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.map((m) => ({
              role: m.role === 'assistant' ? 'assistant' : 'user',
              content: String(m.content || '').slice(0, 500),
            })),
          ],
        }),
        signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined,
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => res.statusText);
        lastError = new Error(`Groq (${model}) ${res.status}: ${errText}`);
        continue;
      }

      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content?.trim();
      if (reply) return reply;
      lastError = new Error(`Groq (${model}) returned empty reply`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('All Groq models failed');
}

const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.5-flash'];

async function callGemini(messages, apiKey) {
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content || '').slice(0, 500) }],
  }));

  let lastError = null;
  for (const model of GEMINI_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: 420,
            },
          }),
          signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined,
        }
      );

      if (!res.ok) {
        const errText = await res.text().catch(() => res.statusText);
        lastError = new Error(`Gemini (${model}) ${res.status}: ${errText}`);
        continue;
      }

      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (reply) return reply;
      lastError = new Error(`Gemini (${model}) returned empty reply`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('All Gemini models failed');
}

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
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const ip =
    (req.headers?.['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(ip)) {
    return res.status(429).json({
      success: false,
      error: 'Too many messages. Please wait a minute or chat with us directly on WhatsApp.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const trimmedMessages = rawMessages
      .filter((m) => m && typeof m.content === 'string' && m.content.trim())
      .slice(-8)
      .map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content.trim().slice(0, 500),
      }));

    if (trimmedMessages.length === 0) {
      return res.status(400).json({ success: false, error: 'Please enter a message.' });
    }

    const lastUserText = trimmedMessages[trimmedMessages.length - 1].content;
    const groqKey = process.env.GROQ_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    // 1. Primary: Groq Free API
    if (groqKey && !groqKey.includes('your_')) {
      try {
        const reply = await callGroq(trimmedMessages, groqKey);
        return res.status(200).json({ success: true, reply, provider: 'groq' });
      } catch (groqErr) {
        console.warn('Groq chat fallback triggered:', groqErr.message);
      }
    }

    // 2. Fallback: Google Gemini Free API
    if (geminiKey && !geminiKey.includes('your_')) {
      try {
        const reply = await callGemini(trimmedMessages, geminiKey);
        return res.status(200).json({ success: true, reply, provider: 'gemini' });
      } catch (geminiErr) {
        console.warn('Gemini chat fallback triggered:', geminiErr.message);
      }
    }

    // 3. Graceful Local Grounded Fallback (works even before API keys are added)
    const fallbackReply = getLocalFallbackReply(lastUserText);
    return res.status(200).json({
      success: true,
      reply: fallbackReply,
      provider: 'local-faq',
    });
  } catch (err) {
    console.error('Chat API error:', err);
    return res.status(500).json({
      success: false,
      error: 'Unable to process your question right now. Please try WhatsApp or our consultation form.',
    });
  }
}
