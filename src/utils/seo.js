// Dynamic per-route SEO, Open Graph, Canonical, and Schema.org JSON-LD manager

const SITE_URL = 'https://www.royalhaven.com.ng';
const DEFAULT_IMAGE = `${SITE_URL}/images/og-image.jpg`;

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(id, schema) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(id);
  if (!schema) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  if (!existing) document.head.appendChild(script);
}

function clampSeoText(text, maxLen) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\-–|]+$/, '')}…`;
}

export function applyRouteSeo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  schema = null,
  breadcrumbs = null,
}) {
  if (typeof document === 'undefined') return;

  const safeTitle = clampSeoText(title, 60);
  const safeDescription = clampSeoText(description, 155);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
  const absoluteImage = image?.startsWith('http') ? image : `${SITE_URL}${image || '/images/og-image.jpg'}`;

  document.title = safeTitle;
  upsertCanonical(canonicalUrl);

  upsertMeta('name', 'title', safeTitle);
  upsertMeta('name', 'description', safeDescription);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:title', safeTitle);
  upsertMeta('property', 'og:description', safeDescription);
  upsertMeta('property', 'og:image', absoluteImage);
  upsertMeta('name', 'twitter:url', canonicalUrl);
  upsertMeta('name', 'twitter:title', safeTitle);
  upsertMeta('name', 'twitter:description', safeDescription);
  upsertMeta('name', 'twitter:image', absoluteImage);

  upsertJsonLd('rh-route-schema', schema);

  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'page_view',
      page_path: normalizedPath,
      page_title: safeTitle,
      page_location: canonicalUrl,
    });
  }

  if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
    upsertJsonLd('rh-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.path === '/' ? SITE_URL : `${SITE_URL}${crumb.path}`,
      })),
    });
  } else {
    upsertJsonLd('rh-breadcrumb-schema', null);
  }
}

export function navigateTo(path) {
  if (typeof window === 'undefined') return;
  const target = path.startsWith('/') ? path : `/${path}`;
  if (window.location.pathname + window.location.hash !== target) {
    window.history.pushState(null, '', target);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  if (!target.includes('#')) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
