// Post-build static SEO/AEO prerenderer for Royal Haven
// Emits real crawlable HTML files with route-specific title, meta, canonical, OG, JSON-LD, and semantic fallback content

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const SITE_URL = 'https://www.royalhaven.com.ng';

const ROUTES = [
  {
    path: '/services',
    title: 'Property Management Services in Lagos & Ogun State | Royal Haven',
    description:
      'Explore Royal Haven’s 8 property management services: tenant screening, facility maintenance, lettings & leasing, estate surveying, documentation, inspections, and advisory.',
    h1: 'Property Management Services in Lagos & Ogun State',
    summary:
      'Royal Haven Realty & Property Managers Ltd. delivers Property Management, Facility & Maintenance Management, Lettings & Leasing, Estate Surveying & Valuation, Tenant Screening, Property Documentation, Property Inspection, and Property Management Advisory.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Property Management & Real Estate Services',
      provider: { '@type': 'RealEstateAgent', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
      areaServed: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
    },
  },
  {
    path: '/calculator',
    title: 'Nigeria Landlord Rental Income Calculator (NGN, USD, GBP, CAD) | Royal Haven',
    description:
      'Calculate your exact 90% net rental income and monthly payout in Nigeria under Royal Haven’s flat 10% property management fee. Supports NGN, USD, GBP, and CAD.',
    h1: 'Nigeria Landlord Rental Income Calculator',
    summary:
      'Estimate annual and monthly 90% net landlord payouts in NGN, USD, GBP, and CAD under Royal Haven’s flat 10% management fee with zero hidden charges.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Royal Haven Landlord Rental Income Calculator',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      url: `${SITE_URL}/calculator`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'NGN' },
    },
  },
  {
    path: '/about',
    title: 'About Royal Haven & Executive Leadership | Property Managers Nigeria',
    description:
      'Learn about Royal Haven Realty & Property Managers Ltd., our mission, core values, and Managing Director Ibrahim Ridwan Olasunkanmi serving Lagos and Ogun State.',
    h1: 'About Royal Haven Realty & Property Managers Ltd.',
    summary:
      'Led by Managing Director & CEO Ibrahim Ridwan Olasunkanmi, Royal Haven protects landlord investments across Lagos and Ogun State through transparent rent remittance, tenant vetting, and preventative maintenance.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Royal Haven Realty & Property Managers Ltd.',
      url: `${SITE_URL}/about`,
    },
  },
  {
    path: '/blog',
    title: 'Nigeria Property Management Journal & Landlord Guides | Royal Haven',
    description:
      'Read practical guides on tenant screening, maximizing rental yield, estate surveying, and landlord asset protection across Lagos and Ogun State, Nigeria.',
    h1: 'Royal Haven Journal & Landlord Guides',
    summary:
      'Practical articles and real estate insights on tenant screening, rental yield optimization, and estate surveying in Lagos and Ogun State.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Royal Haven Journal & Insights',
      url: `${SITE_URL}/blog`,
    },
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Royal Haven Realty & Property Managers Ltd.',
    description:
      'How Royal Haven Realty & Property Managers Ltd. collects, uses, and protects landlord, tenant, and website inquiry data under the Nigeria Data Protection Act (NDPA).',
    h1: 'Privacy Policy',
    summary:
      'Royal Haven Realty & Property Managers Ltd. protects client, landlord, and tenant records under the Nigeria Data Protection Act (NDPA) with encrypted storage and Row Level Security.',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Royal Haven Realty & Property Managers Ltd.',
    description:
      'Terms governing use of the Royal Haven website, rental income calculator, and Property Owner Portal.',
    h1: 'Terms of Service',
    summary:
      'Terms governing use of royalhaven.com.ng, the Landlord Rental Income Calculator, and the Property Owner Portal under the laws of the Federal Republic of Nigeria.',
  },
  {
    path: '/property-management-lagos',
    title: 'Property Management Company in Lagos (Lekki, Ikoyi, VI, Ikeja) | Royal Haven',
    description:
      'Trusted property managers in Lagos State. Full-service residential & commercial property management, tenant screening, facility maintenance, service charge administration, and 90% net rent remittance.',
    h1: 'Trusted Property Managers in Lagos State',
    summary:
      'Royal Haven manages residential and commercial properties across Lekki Phase 1, Ikoyi, Victoria Island, Ikeja GRA, Magodo, Ajah, and Surulere with 90% net rent remitted in 24–48 hours.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Property Management in Lagos State',
      serviceType: 'Property & Facility Management',
      provider: { '@type': 'RealEstateAgent', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
      areaServed: ['Lekki Phase 1', 'Ikoyi', 'Victoria Island', 'Ikeja GRA', 'Magodo', 'Ajah', 'Surulere'],
    },
  },
  {
    path: '/property-management-ogun',
    title: 'Property Managers in Ogun State (Abeokuta, Mowe, Ibafo, Arepo, Sagamu) | Royal Haven',
    description:
      'Professional property & estate management in Ogun State covering Abeokuta, Mowe, Ibafo, Arepo, Magboro, Sango-Ota, and Sagamu. Vetted tenants, routine inspections, and prompt 90% rent remittance.',
    h1: 'Professional Property Managers in Ogun State',
    summary:
      'On-ground estate management, tenant screening, routine photo inspections, and 90% net rent remittance across Abeokuta, Arepo, Magboro, Mowe, Ibafo, Sagamu, and Sango-Ota.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Property Management in Ogun State',
      serviceType: 'Property & Estate Management',
      provider: { '@type': 'RealEstateAgent', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
      areaServed: ['Abeokuta', 'Arepo', 'Magboro', 'Mowe', 'Ibafo', 'Sagamu', 'Sango-Ota'],
    },
  },
  {
    path: '/diaspora-landlords',
    title: 'Diaspora Landlord Property Management in Nigeria (UK, USA, Canada) | Royal Haven',
    description:
      'Manage your Nigerian property from the UK, USA, or Canada without caretaker stress. Royal Haven provides 90% net rent remittance, photo-verified inspections, vetted tenants, and a 24/7 Owner Portal.',
    h1: 'Hands-Free Property Management for Diaspora Landlords',
    summary:
      'Zero caretaker leakage for UK, US, and Canada-based Nigerian landlords. Track 90% direct rent remittances and dated photo inspection reports from anywhere via the 24/7 Owner Portal.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Diaspora Landlord Property Management Nigeria',
      serviceType: 'Remote Property Management',
      provider: { '@type': 'RealEstateAgent', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
      areaServed: ['Lagos State, Nigeria', 'Ogun State, Nigeria'],
    },
  },
  {
    path: '/article/key-things-about-tenant-screening-lagos-ogun',
    title: 'Key Things Property Owners in Lagos & Ogun State Must Know About Tenant Screening | Royal Haven',
    description:
      'Conducting thorough multi-stage background checks and document verification is the single most effective way to protect your rental income and property integrity.',
    h1: 'Key Things Property Owners in Lagos & Ogun State Must Know About Tenant Screening',
    summary:
      'Learn Royal Haven’s 4-point tenant vetting protocol covering government ID checks, employment and income verification, past landlord references, and legally binding tenancy agreements.',
    type: 'article',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'Key Things Property Owners in Lagos & Ogun State Must Know About Tenant Screening',
      datePublished: '2026-08-28',
      author: { '@type': 'Person', name: 'Ibrahim Ridwan Olasunkanmi (CEO & MD)' },
      publisher: { '@type': 'Organization', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
    },
  },
  {
    path: '/article/how-professional-property-management-maximizes-rental-yield',
    title: 'How Professional Property Management Maximizes Rental Yield & Long-Term Asset Value | Royal Haven',
    description:
      'Routine inspections, proactive maintenance, and transparent financial remittance prevent asset decay while optimizing long-term rental income.',
    h1: 'How Professional Property Management Maximizes Rental Yield & Long-Term Asset Value',
    summary:
      'How scheduled inspections, vacancy reduction, and prompt 90% net rent remittance protect Nigerian real estate investments and boost long-term yield.',
    type: 'article',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How Professional Property Management Maximizes Rental Yield & Long-Term Asset Value',
      datePublished: '2026-08-25',
      author: { '@type': 'Person', name: 'Ibrahim Ridwan Olasunkanmi (CEO & MD)' },
      publisher: { '@type': 'Organization', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
    },
  },
  {
    path: '/article/importance-of-estate-surveying-and-valuation-reports',
    title: 'The Importance of Accurate Estate Surveying and Valuation Reports Before Investing | Royal Haven',
    description:
      'Accurate survey reports and valuation audits support informed decision-making, secure bank financing, and prevent land boundary disputes.',
    h1: 'The Importance of Accurate Estate Surveying and Valuation Reports Before Investing',
    summary:
      'Why boundary verification, market valuation, and title document checks (Deed of Assignment, Governor’s Consent, C of O) protect property buyers in Lagos and Ogun State.',
    type: 'article',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'The Importance of Accurate Estate Surveying and Valuation Reports Before Investing',
      datePublished: '2026-08-20',
      author: { '@type': 'Person', name: 'Royal Haven Valuation Team' },
      publisher: { '@type': 'Organization', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
    },
  },
];

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const baseHtmlPath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('prerender: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

for (const route of ROUTES) {
  const canonical = `${SITE_URL}${route.path}`;
  const ogType = route.type || 'website';

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/?>/, `<meta name="title" content="${escapeAttr(route.title)}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(route.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${ogType}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(route.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttr(route.description)}" />`)
    .replace(/<meta (?:name|property)="twitter:url" content="[^"]*"\s*\/?>/, `<meta name="twitter:url" content="${canonical}" />`)
    .replace(/<meta (?:name|property)="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`)
    .replace(/<meta (?:name|property)="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`);

  const hasVisibleFaq = [
    '/services',
    '/calculator',
    '/property-management-lagos',
    '/property-management-ogun',
    '/diaspora-landlords',
  ].includes(route.path);

  // Google Structured Data compliance: remove FAQPage schema from routes that do not visibly render the FAQ
  if (!hasVisibleFaq) {
    html = html.replace(/<script id="rh-faq-schema" type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  }

  if (route.schema) {
    const ldScript = `\n    <script id="rh-route-schema" type="application/ld+json">${JSON.stringify(route.schema)}</script>\n  </head>`;
    html = html.replace('</head>', ldScript);
  }

  // Provide clean semantic HTML inside <noscript> for non-JS crawlers
  const noscriptBlock = `<div id="root"></div>\n    <noscript><main style="max-width:720px;margin:40px auto;padding:0 16px;font-family:system-ui,sans-serif;"><h1>${escapeAttr(route.h1)}</h1><p>${escapeAttr(route.summary)}</p><p><a href="/">Royal Haven Home</a> | <a href="/services">Services</a> | <a href="/calculator">Calculator</a> | <a href="/about">About</a> | <a href="/blog">Journal</a></p></main></noscript>`;
  html = html.replace('<div id="root"></div>', noscriptBlock);

  const outDir = path.join(DIST_DIR, route.path.replace(/^\/+/, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`prerender: generated ${ROUTES.length} static SEO routes in dist/`);
