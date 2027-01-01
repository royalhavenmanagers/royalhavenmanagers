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
    title: 'Property Management Services Nigeria | Royal Haven',
    description:
      'Explore Royal Haven’s 8 property management services in Nigeria: tenant screening, facility maintenance, lettings, surveying, and inspections.',
    h1: 'Property Management Services in Nigeria',
    summary:
      'Royal Haven Realty & Property Managers Ltd. delivers Property Management, Facility & Maintenance Management, Lettings & Leasing, Estate Surveying & Valuation, Tenant Screening, Property Documentation, Property Inspection, and Property Management Advisory across Nigeria.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Property Management & Real Estate Services',
      provider: { '@type': 'RealEstateAgent', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
      areaServed: ['Nigeria', 'Lagos State, Nigeria', 'Ogun State, Nigeria'],
    },
  },
  {
    path: '/calculator',
    title: 'Nigeria Rental Income Calculator | Royal Haven',
    description:
      'Calculate your 90% net rental income and monthly payout in Nigeria under Royal Haven’s flat 10% management fee in NGN, USD, GBP, and CAD.',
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
    title: 'About Royal Haven Realty | Property Managers Nigeria',
    description:
      'Meet Royal Haven Realty & Property Managers Ltd., our mission, core values, and Managing Director Ibrahim Ridwan Olasunkanmi serving Nigeria.',
    h1: 'About Royal Haven Realty & Property Managers Ltd.',
    summary:
      'Led by Managing Director & CEO Ibrahim Ridwan Olasunkanmi, Royal Haven protects landlord investments across Nigeria with hubs in Lagos and Ogun State through transparent rent remittance, tenant vetting, and preventative maintenance.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About Royal Haven Realty & Property Managers Ltd.',
      url: `${SITE_URL}/about`,
    },
  },
  {
    path: '/blog',
    title: 'Nigeria Property Management Guides | Royal Haven',
    description:
      'Read practical landlord guides on tenant screening, rental yield optimization, estate surveying, and asset protection across Nigeria.',
    h1: 'Royal Haven Journal & Landlord Guides',
    summary:
      'Practical articles and real estate insights on tenant screening, rental yield optimization, and estate surveying across Nigeria.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Royal Haven Journal & Insights',
      url: `${SITE_URL}/blog`,
    },
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Royal Haven Realty Nigeria',
    description:
      'Learn how Royal Haven Realty & Property Managers Ltd. collects, stores, and protects landlord and tenant data under Nigeria’s NDPA framework.',
    h1: 'Privacy Policy',
    summary:
      'Royal Haven Realty & Property Managers Ltd. protects client, landlord, and tenant records under the Nigeria Data Protection Act (NDPA) with encrypted storage and Row Level Security.',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Royal Haven Realty Nigeria',
    description:
      'Read the terms of service governing the Royal Haven Realty website, landlord rental income calculator, and 24/7 Property Owner Portal.',
    h1: 'Terms of Service',
    summary:
      'Terms governing use of royalhaven.com.ng, the Landlord Rental Income Calculator, and the Property Owner Portal under the laws of the Federal Republic of Nigeria.',
  },
  {
    path: '/property-management-lagos',
    title: 'Property Managers in Lagos State | Royal Haven',
    description:
      'Trusted property managers in Lagos (Lekki, Ikoyi, VI, Ikeja, Magodo). Vetted tenants, facility care, and 90% net rent remitted in 48 hours.',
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
    title: 'Property Managers in Ogun State | Royal Haven',
    description:
      'Professional property managers in Ogun State (Abeokuta, Arepo, Mowe, Ibafo, Sagamu). Vetted tenants, photo inspections, and 90% rent payout.',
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
    title: 'Diaspora Landlord Management Nigeria | Royal Haven',
    description:
      'Manage your Nigerian property from the UK, USA, or Canada with 90% net rent remittance, photo-verified inspections, and a 24/7 Owner Portal.',
    h1: 'Hands-Free Property Management for Diaspora Landlords',
    summary:
      'Zero caretaker leakage for UK, US, and Canada-based Nigerian landlords. Track 90% direct rent remittances and dated photo inspection reports from anywhere via the 24/7 Owner Portal.',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Diaspora Landlord Property Management Nigeria',
      serviceType: 'Remote Property Management',
      provider: { '@type': 'RealEstateAgent', name: 'Royal Haven Realty & Property Managers Ltd.', url: SITE_URL },
      areaServed: ['Nigeria', 'Lagos State, Nigeria', 'Ogun State, Nigeria'],
    },
  },
  {
    path: '/article/key-things-about-tenant-screening-lagos-ogun',
    title: 'Tenant Screening Guide: Lagos & Ogun | Royal Haven',
    description:
      'Learn how multi-stage tenant background checks, income audits, and guarantor verification protect your rental income in Lagos and Ogun State.',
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
    title: 'Maximize Rental Yield in Nigeria | Royal Haven',
    description:
      'Discover how routine inspections, proactive maintenance, and prompt 90% rent remittance prevent asset decay and grow long-term rental yield.',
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
    title: 'Estate Surveying & Valuation Guide | Royal Haven',
    description:
      'See why boundary surveys, market valuations, and title checks prevent land disputes and protect property investments across Nigeria.',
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

const ROUTE_SECTIONS = {
  '/services': `
    <h2>8 Core Property Management Services Across Nigeria</h2>
    <ul>
      <li><strong>Property Management:</strong> End-to-end rent collection, tenant relations, lease enforcement, and 90% net rent remittance within 24–48 banking hours under a flat 10% fee.</li>
      <li><strong>Facility &amp; Maintenance Management:</strong> Scheduled preventative maintenance, vetted contractor supervision, upfront repair quotes, and photo-verified job completion with zero hidden markups.</li>
      <li><strong>Lettings &amp; Leasing:</strong> Targeted property marketing, prospect viewings, move-in inventory checks, and legally structured tenancy agreements to minimize vacancy periods.</li>
      <li><strong>Estate Surveying &amp; Valuation:</strong> Boundary verification, current market valuations, rental yield benchmarks, and structural asset condition reviews.</li>
      <li><strong>Tenant Screening &amp; Vetting:</strong> 4-point screening covering government ID verification, employment and income audits, bank statement review, and solvent guarantor checks.</li>
      <li><strong>Property Documentation:</strong> Verification and secure digital archiving of title documents (C of O, Governor's Consent, Deed of Assignment) and tenancy agreements.</li>
      <li><strong>Routine Property Inspection:</strong> Scheduled physical audits with dated photographic condition reports uploaded directly to your 24/7 Owner Portal.</li>
      <li><strong>Property Management Advisory:</strong> Data-backed guidance on rental pricing, tenant retention, capital improvements, and portfolio yield optimization.</li>
    </ul>
    <h2>Transparent 90/10 Management Structure</h2>
    <p>Royal Haven Realty &amp; Property Managers Ltd. operates from Suite 31, Grace Shopping Complex, Opposite Opeyemi Event Centre, Beside Hommies Hotel, Ijoko Road, Sango Otta, Ogun State, serving landlords nationwide across Lagos State, Ogun State, and the Nigerian diaspora in the UK, USA, and Canada.</p>`,

  '/calculator': `
    <h2>How the 90/10 Landlord Rental Income Calculator Works</h2>
    <p>Enter your annual rent per unit and number of units to calculate your exact gross annual rental income, Royal Haven's flat 10% management fee, and your guaranteed 90% net landlord payout. Switch instantly between Nigerian Naira (NGN), US Dollars (USD), British Pounds (GBP), and Canadian Dollars (CAD) to plan diaspora cash flow.</p>
    <h2>What Is Included in the Flat 10% Fee</h2>
    <ul>
      <li>Zero upfront onboarding fees or hidden administrative surcharges.</li>
      <li>Multi-stage tenant screening (ID, employment, bank statements, and guarantors).</li>
      <li>Routine physical property inspections with dated photographic reports.</li>
      <li>Direct bank remittance of 90% net collected rent within 24–48 banking hours.</li>
      <li>24/7 digital Owner Portal access for live rent ledgers, receipts, and tenancy documents.</li>
    </ul>`,

  '/about': `
    <h2>Structured Property Management &amp; Asset Stewardship</h2>
    <p>Royal Haven Realty &amp; Property Managers Ltd. protects residential and commercial real estate investments across Nigeria. Led by Managing Director &amp; CEO Ibrahim Ridwan Olasunkanmi, our team combines disciplined tenant vetting, scheduled physical inspections, preventative facility upkeep, and direct 90% net rent remittance.</p>
    <h2>Our Mission, Vision &amp; Core Values</h2>
    <ul>
      <li><strong>Mission:</strong> Deliver disciplined property management that protects asset value, maintains steady rental income, and provides clear digital reporting to property owners.</li>
      <li><strong>Vision:</strong> Set the standard for transparent property management, asset preservation, and timely rent remittance across Nigeria.</li>
      <li><strong>Core Values:</strong> Integrity, Professionalism, Transparency, Accountability, Excellence, and Client Satisfaction.</li>
    </ul>
    <h2>Head Office &amp; Direct Contact</h2>
    <p>Suite 31, Grace Shopping Complex, Opposite Opeyemi Event Centre, Beside Hommies Hotel, Ijoko Road, Sango Otta, Ogun State, Nigeria. Open Monday to Saturday, 8:00 AM – 6:00 PM WAT. Phone &amp; WhatsApp: +234 815 378 5297.</p>`,

  '/blog': `
    <h2>Featured Landlord Guides &amp; Property Insights</h2>
    <ul>
      <li><a href="/article/key-things-about-tenant-screening-lagos-ogun">Key Things Property Owners in Lagos &amp; Ogun State Must Know About Tenant Screening</a> — Learn our 4-point tenant vetting protocol to prevent rent default and property damage.</li>
      <li><a href="/article/how-professional-property-management-maximizes-rental-yield">How Professional Property Management Maximizes Rental Yield &amp; Long-Term Asset Value</a> — Why preventative maintenance, vacancy reduction, and prompt 90% remittance outperform informal caretakers.</li>
      <li><a href="/article/importance-of-estate-surveying-and-valuation-reports">The Importance of Accurate Estate Surveying and Valuation Reports Before Investing</a> — How boundary checks, market valuations, and title audits protect Nigerian property buyers.</li>
    </ul>
    <p>Published by Royal Haven Realty &amp; Property Managers Ltd. to help resident and diaspora landlords protect their Nigerian real estate investments.</p>`,

  '/property-management-lagos': `
    <h2>Areas We Manage Across Lagos State</h2>
    <p>Royal Haven manages residential apartment blocks, luxury duplexes, terraces, and commercial plazas across Lekki Phase 1, Ikoyi, Victoria Island, Ikeja GRA, Magodo Phase 1 &amp; 2, Ajah, Sangotedo, Surulere, Yaba, and Maryland.</p>
    <h2>Why Lagos Property Owners Choose Royal Haven</h2>
    <ul>
      <li><strong>Lagos Tenancy Law Compliance:</strong> Legally drafted tenancy agreements, statutory notice handling, and verified tenant documentation to protect your rights.</li>
      <li><strong>Service Charge &amp; Facility Management:</strong> Transparent service charge budgeting, security and utility oversight, and vetted artisan supervision with zero hidden markups.</li>
      <li><strong>90% Net Remittance in 24–48 Hours:</strong> Direct bank payout accompanied by itemized digital statements inside your 24/7 Owner Portal.</li>
      <li><strong>4-Point Tenant Screening:</strong> Verified government ID, employment and income audit, bank statement review, and solvent guarantors before keys are handed over.</li>
    </ul>`,

  '/property-management-ogun': `
    <h2>Ogun State &amp; Lagos-Ibadan Corridor Coverage</h2>
    <p>Headquartered at Suite 31, Grace Shopping Complex, Ijoko Road, Sango Otta, Ogun State, Royal Haven delivers on-ground property and estate management across Abeokuta (Oke-Ilewo &amp; GRA), Arepo, Magboro, Mowe, Ibafo, Sagamu, Sango-Ota, and the Redemption Camp axis.</p>
    <h2>Hands-Free Estate Stewardship in Ogun State</h2>
    <ul>
      <li><strong>Dedicated On-Ground Inspections:</strong> Scheduled physical visits with dated photographic condition reports so out-of-state and Lagos-based landlords always see their building's true condition.</li>
      <li><strong>Rigorous Tenant Vetting:</strong> Multi-stage identity, income, and guarantor verification to eliminate non-paying tenants and informal caretaker risks.</li>
      <li><strong>Prompt 90% Rent Remittance:</strong> Structured rent reminders, 24–48 hour bank disbursement, and transparent maintenance quotes approved by the owner beforehand.</li>
    </ul>`,

  '/diaspora-landlords': `
    <h2>Manage Your Nigerian Property From the UK, USA, or Canada</h2>
    <p>Owning residential or commercial real estate in Lagos or Ogun State while living abroad should never depend on informal caretakers or family favours. Royal Haven Realty &amp; Property Managers Ltd. gives diaspora landlords full legal, financial, and visual control over their Nigerian assets.</p>
    <h2>Built for Overseas Property Owners</h2>
    <ul>
      <li><strong>Zero Caretaker Leakage:</strong> Every rent payment, flat 10% management fee, and pre-approved maintenance invoice is logged transparently in your 24/7 Owner Portal.</li>
      <li><strong>Dated Photographic Inspection Reports:</strong> Inspect your building remotely through scheduled physical audits with timestamped photos.</li>
      <li><strong>Direct 90% Bank Remittance:</strong> Collected rent is remitted within 24–48 banking hours with itemized digital payout slips.</li>
      <li><strong>Multi-Currency Yield Planning:</strong> Model your expected returns in NGN, GBP, USD, or CAD using our free <a href="/calculator">Landlord Rental Income Calculator</a>.</li>
    </ul>`,

  '/privacy': `
    <h2>Data Collection, Security &amp; NDPA Compliance</h2>
    <p>Royal Haven Realty &amp; Property Managers Ltd. collects only the contact, property, and tenancy records required to deliver property management services, respond to consultations, and operate the 24/7 Owner Portal. All portal records are protected with encrypted transport, role-based access control, and Postgres Row Level Security (RLS) in accordance with the Nigeria Data Protection Act (NDPA).</p>
    <p>We never sell or rent client, landlord, or tenant personal data to third parties. To request access, correction, or deletion of your records, email royalhavenrealtyproperty@gmail.com or call +234 815 378 5297.</p>`,

  '/terms': `
    <h2>Website, Calculator &amp; Owner Portal Terms</h2>
    <p>These terms govern your use of https://www.royalhaven.com.ng, the Landlord Rental Income Calculator, and the Royal Haven Property Owner Portal under the laws of the Federal Republic of Nigeria. Calculator figures are planning estimates based on our standard 10% flat management fee on collected rent; final management terms are governed by your signed Property Management Agreement with Royal Haven Realty &amp; Property Managers Ltd.</p>
    <p>Portal account holders are responsible for maintaining the confidentiality of their login credentials. For questions regarding these terms, contact royalhavenrealtyproperty@gmail.com.</p>`,

  '/article/key-things-about-tenant-screening-lagos-ogun': `
    <h2>Protecting Your Investment Through Rigorous Vetting</h2>
    <p>For real estate owners across Lagos State, Ogun State, and Nigeria, securing reliable tenants is essential to maintaining property value and guaranteeing consistent rental income. Relying solely on informal interviews or verbal promises often leads to delayed rent remittances, unmanaged property damage, and legal disputes.</p>
    <h2>The Royal Haven 4-Point Tenant Vetting Protocol</h2>
    <ol>
      <li><strong>Identity &amp; Official Document Verification:</strong> Confirming valid government-issued identification and legal standing.</li>
      <li><strong>Employment &amp; Income Audit:</strong> Verifying stable employment, business registration, and bank statements to confirm rental affordability.</li>
      <li><strong>Past Landlord &amp; Guarantor Checks:</strong> Auditing prior tenancy history and confirming solvent guarantors before keys are handed over.</li>
      <li><strong>Custom Tenancy Agreement Drafting:</strong> Structuring legally binding agreements compliant with state tenancy laws to protect the landlord's asset rights.</li>
    </ol>`,

  '/article/how-professional-property-management-maximizes-rental-yield': `
    <h2>Property Management Beyond Rent Collection</h2>
    <p>Many landlords assume property management is simply collecting annual rent. In reality, disciplined property management is an active financial safeguard that prevents asset decay, reduces costly void periods, and compounds long-term rental yield.</p>
    <h2>Key Drivers of Higher Rental Yield in Nigeria</h2>
    <ul>
      <li><strong>Preventative Maintenance vs. Reactive Repairs:</strong> Scheduled physical inspections catch minor plumbing leaks or structural wear early before they escalate into expensive emergency overhauls.</li>
      <li><strong>Prompt 90% Rent Remittance:</strong> Structured rent reminders and itemized digital accounting ensure 90% net collected rent reaches your bank account within 24–48 banking hours.</li>
      <li><strong>Vacancy Reduction:</strong> Proactive renewal tracking and targeted lettings keep residential and commercial units occupied consistently.</li>
    </ul>`,

  '/article/importance-of-estate-surveying-and-valuation-reports': `
    <h2>Making Data-Driven Real Estate Investment Decisions</h2>
    <p>Whether purchasing residential duplexes, apartment blocks, or commercial office spaces in Lagos or Ogun State, confirming the exact legal boundary and true market value of an asset before committing capital is essential.</p>
    <h2>What a Professional Estate Survey &amp; Valuation Covers</h2>
    <ul>
      <li><strong>Boundary Verification:</strong> Confirming physical survey beacons against official state land registry records to prevent encroachment and boundary disputes.</li>
      <li><strong>Current Market Valuation:</strong> Assessing rental income potential, comparable sales data, and physical structural condition to avoid overpaying.</li>
      <li><strong>Title Document Audits:</strong> Verifying Deed of Assignment, Governor's Consent, and Certificate of Occupancy (C of O) status before closing.</li>
    </ul>`,
};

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

  // Provide rich crawlable semantic HTML inside #root (replaced by React on mount; seen immediately by Bing, Google, and AI/GEO crawlers)
  const extraSections = ROUTE_SECTIONS[route.path] || '';
  const rootFallback = `<div id="root"><main style="max-width:760px;margin:48px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;color:#1D1D1F;line-height:1.6;"><h1>${escapeAttr(route.h1)}</h1><p>${escapeAttr(route.summary)}</p>${extraSections}<nav aria-label="Primary navigation" style="margin-top:24px;"><a href="/">Royal Haven Home</a> | <a href="/services">Services</a> | <a href="/calculator">Calculator</a> | <a href="/about">About</a> | <a href="/blog">Journal</a> | <a href="/property-management-lagos">Lagos</a> | <a href="/property-management-ogun">Ogun</a> | <a href="/diaspora-landlords">Diaspora</a> | <a href="/privacy">Privacy</a> | <a href="/terms">Terms</a></nav></main></div>`;
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/, rootFallback);

  const outDir = path.join(DIST_DIR, route.path.replace(/^\/+/, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`prerender: generated ${ROUTES.length} static SEO routes in dist/`);
