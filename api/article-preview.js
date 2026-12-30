// Vercel Serverless Function to dynamically inject Open Graph & Twitter meta tags
// for article social shares (WhatsApp, Twitter/X, Facebook, LinkedIn, iMessage, Telegram, etc.)

const DEFAULT_ARTICLES = [
  {
    id: "blog-1",
    title: "Key Things Property Owners in Lagos & Ogun State Must Know About Tenant Screening",
    slug: "key-things-about-tenant-screening-lagos-ogun",
    category: "Tenant Screening",
    coverImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    author: "Ibrahim Ridwan Olasunkanmi (CEO & MD)",
    date: "2026-08-28",
    readTime: "4 min read",
    summary: "Conducting thorough multi-stage background checks and document verification is the single most effective way to protect your rental income and property integrity."
  },
  {
    id: "blog-2",
    title: "How Professional Property Management Maximizes Rental Yield & Long-Term Asset Value",
    slug: "how-professional-property-management-maximizes-rental-yield",
    category: "Property Management",
    coverImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    author: "Ibrahim Ridwan Olasunkanmi (CEO & MD)",
    date: "2026-08-25",
    readTime: "5 min read",
    summary: "Routine inspections, proactive maintenance, and transparent financial remittance prevent asset decay while optimizing long-term rental income."
  },
  {
    id: "blog-3",
    title: "The Importance of Accurate Estate Surveying and Valuation Reports Before Investing",
    slug: "importance-of-estate-surveying-and-valuation-reports",
    category: "Estate Surveying",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    author: "Royal Haven Valuation Team",
    date: "2026-08-20",
    readTime: "6 min read",
    summary: "Accurate survey reports and valuation audits support informed decision-making, secure bank financing, and prevent land boundary disputes."
  }
];

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY;

async function fetchArticleFromSupabase(targetSlug) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    const encoded = encodeURIComponent(targetSlug);
    const sbHeaders = {
      'apikey': SUPABASE_ANON_KEY,
      'Accept': 'application/json'
    };
    if (typeof SUPABASE_ANON_KEY === 'string' && SUPABASE_ANON_KEY.split('.').length === 3) {
      sbHeaders['Authorization'] = `Bearer ${SUPABASE_ANON_KEY}`;
    }

    const res = await fetch(`${SUPABASE_URL}/rest/v1/posts?or=(slug.eq.${encoded},id.eq.${encoded})&limit=1`, {
      headers: sbHeaders,
      signal: AbortSignal.timeout ? AbortSignal.timeout(3000) : undefined
    });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const item = data[0];
        return {
          id: item.id,
          title: item.title,
          slug: item.slug || item.id,
          category: item.category || 'Real Estate Insight',
          coverImage: item.cover_image || item.coverImage,
          author: item.author || 'Royal Haven Realty & Property Managers Ltd.',
          date: item.date,
          readTime: item.read_time || item.readTime || '5 min read',
          summary: item.summary || item.title
        };
      }
    }
  } catch (err) {
    console.warn('Supabase article fetch notice:', err.message);
  }
  return null;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default async function handler(req, res) {
  // Extract slug from query parameters or URL path
  let slug = req.query?.slug;
  if (!slug && req.url) {
    const match = req.url.match(/\/articles?\/([^?&#]+)/);
    if (match) {
      slug = match[1];
    }
  }

  if (slug) {
    slug = decodeURIComponent(slug).trim().replace(/^articles?\//, '');
  }

  // 1. Look up article in DEFAULT_ARTICLES
  let article = null;
  if (slug) {
    article = DEFAULT_ARTICLES.find(
      a => a.slug.toLowerCase() === slug.toLowerCase() || a.id.toLowerCase() === slug.toLowerCase()
    );

    // 2. If not found in defaults, query Supabase
    if (!article) {
      article = await fetchArticleFromSupabase(slug);
    }
  }

  const siteDomain = 'https://www.royalhaven.com.ng';

  // Fallback if article not found
  if (!article) {
    const fallbackTitle = "Royal Haven Realty & Property Managers Ltd. | Property Insights";
    const fallbackDesc = "Building Trust. Managing Excellence. Creating Value. Premier property management, tenant screening, and rent remittance across Nigeria.";
    const fallbackImage = `${siteDomain}/images/og-image.jpg`;

    const fallbackHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(fallbackTitle)}</title>
  <meta property="og:title" content="${escapeHtml(fallbackTitle)}">
  <meta property="og:description" content="${escapeHtml(fallbackDesc)}">
  <meta property="og:image" content="${fallbackImage}">
  <meta property="og:url" content="${siteDomain}">
  <meta name="twitter:card" content="summary_large_image">
  <script>window.location.replace('/#blog');</script>
</head>
<body style="background:#F8FAFC;color:#0F172A;font-family:system-ui,-apple-system,sans-serif;padding:40px;text-align:center;">
  <h2 style="font-family:Georgia,serif;">Royal Haven Realty &amp; Property Managers Ltd.</h2>
  <p style="margin-top:12px;"><a href="/#blog" style="color:#8A6218;font-weight:600;">Browse our property management insights</a></p>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(fallbackHtml);
  }

  // Ensure cover image is an absolute HTTPS URL (WhatsApp / Facebook reject base64 data URLs)
  let coverImage = article.coverImage;
  if (!coverImage || coverImage.startsWith('data:') || typeof coverImage !== 'string') {
    coverImage = `${siteDomain}/images/og-image.jpg`;
  } else if (coverImage.startsWith('/')) {
    coverImage = `${siteDomain}${coverImage}`;
  }

  const articleUrl = `${siteDomain}/article/${article.slug}`;
  const directAppUrl = `/?article=${encodeURIComponent(article.slug)}`;
  const fullRedirectUrl = `${siteDomain}${directAppUrl}`;

  const clamp = (str, max) => {
    const clean = String(str || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max - 1);
    const sp = cut.lastIndexOf(' ');
    return `${(sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[,;:\-–|]+$/, '')}…`;
  };

  const rawTitle = article.title;
  const title = rawTitle.length <= 44 ? `${rawTitle} | Royal Haven` : clamp(rawTitle, 60);
  const description = clamp(
    article.summary || "Practical real estate analysis, property management, and asset protection insights by Royal Haven Realty & Property Managers Ltd.",
    155
  );

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="author" content="${escapeHtml(article.author || 'Royal Haven Realty & Property Managers Ltd.')}">
  <link rel="canonical" href="${articleUrl}">

  <!-- Open Graph / WhatsApp / Facebook / LinkedIn -->
  <meta property="og:site_name" content="Royal Haven Realty & Property Managers Ltd.">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(rawTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="${coverImage}">
  <meta property="og:image:secure_url" content="${coverImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHtml(rawTitle)}">
  <meta property="og:url" content="${articleUrl}">
  <meta property="article:published_time" content="${article.date || '2026-08-28'}">
  <meta property="article:section" content="${escapeHtml(article.category || 'Property Management')}">

  <!-- Twitter / X Meta Tags -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(rawTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${coverImage}">
  <meta name="twitter:image:alt" content="${escapeHtml(rawTitle)}">

  <!-- Instant Client-Side Redirection for Real Human Visitors -->
  <script>
    (function() {
      // Immediate seamless redirect into Royal Haven interactive reader modal
      window.location.replace(${JSON.stringify(directAppUrl)});
    })();
  </script>
  <noscript>
    <meta http-equiv="refresh" content="0;url=${directAppUrl}">
  </noscript>

  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: #F8FAFC;
      color: #0F172A;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      max-width: 640px;
      width: 100%;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      overflow: hidden;
      text-align: left;
    }
    .image-wrap {
      width: 100%;
      height: 280px;
      position: relative;
      background: #0F172A;
      overflow: hidden;
    }
    .image-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .badge {
      position: absolute;
      top: 16px;
      left: 16px;
      background: #0F172A;
      color: #F8FAFC;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
    }
    .content {
      padding: 28px;
    }
    h1 {
      font-size: 24px;
      line-height: 1.3;
      color: #0F172A;
      margin-bottom: 12px;
      font-family: Georgia, serif;
    }
    p {
      color: #334155;
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 24px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      padding: 14px 20px;
      background: #8A6218;
      color: #FFFFFF;
      font-weight: 600;
      font-size: 14px;
      border-radius: 8px;
      text-decoration: none;
      transition: background-color 0.2s ease;
    }
    .btn:hover {
      background: #724F12;
    }
    .redirect-note {
      text-align: center;
      font-size: 12px;
      color: #475569;
      margin-top: 14px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="image-wrap">
      <img src="${coverImage}" alt="${escapeHtml(rawTitle)}">
      <span class="badge">${escapeHtml(article.category || 'Insight')}</span>
    </div>
    <div class="content">
      <h1>${escapeHtml(rawTitle)}</h1>
      <p>${escapeHtml(description)}</p>
      <a href="${directAppUrl}" class="btn">Read Full Article on Royal Haven &rarr;</a>
      <div class="redirect-note">Opening Royal Haven interactive reader...</div>
    </div>
  </div>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // Cache at edge for 10 minutes, serve stale up to 1 day
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=86400');
  return res.status(200).send(html);
}
