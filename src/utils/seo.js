import { notFoundSeo, seoRoutes } from '../data/seo.js';
import { EMAIL } from '../data/site.js';

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const normalize = (path) => path.replace(/\/+$/, '') || '/';

function structuredData(path, page) {
  if (page.noindex || !__SITE_URL__) return null;
  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${__SITE_URL__}/#organization`,
          name: 'Rawwitit Dezignz n Werrz',
          alternateName: 'RAWWITIT',
          url: `${__SITE_URL__}/`,
          logo: `${__SITE_URL__}/icons/favicon.png`,
          email: EMAIL,
          telephone: '+1-737-717-7449',
          founder: { '@type': 'Person', name: 'Cj Johnson' },
          address: { '@type': 'PostalAddress', addressLocality: 'Austin', addressRegion: 'TX', addressCountry: 'US' },
        },
        {
          '@type': 'WebSite',
          name: 'Rawwitit Dezignz n Werrz',
          url: `${__SITE_URL__}/`,
          publisher: { '@id': `${__SITE_URL__}/#organization` },
        },
      ],
    };
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${__SITE_URL__}/` },
      { '@type': 'ListItem', position: 2, name: page.crumb, item: `${__SITE_URL__}${path}` },
    ],
  };
}

/** Head markup for a path. Shared by the prerender step and client navigation. */
export function renderSeo(pathname) {
  const path = normalize(pathname);
  const page = seoRoutes[path] || notFoundSeo;
  const meta = (attr, name, content) => `<meta data-seo ${attr}="${name}" content="${escapeHtml(content)}">`;
  const ogDescription = page.ogDescription || page.description;
  const tags = [
    `<title data-seo>${escapeHtml(page.title)}</title>`,
    meta('name', 'description', page.description),
    page.keywords && meta('name', 'keywords', page.keywords),
    meta('name', 'robots', page.noindex ? 'noindex' : 'index, follow'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', ogDescription),
    meta('property', 'og:type', 'website'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', ogDescription),
  ];
  // These need an absolute origin, so they are left out until SITE_URL is known.
  if (__SITE_URL__) {
    tags.push(meta('property', 'og:image', `${__SITE_URL__}/images/og-image.jpg`));
    tags.push(meta('name', 'twitter:image', `${__SITE_URL__}/images/og-image.jpg`));
    if (!page.noindex) {
      tags.push(`<link data-seo rel="canonical" href="${__SITE_URL__}${path}">`);
      tags.push(meta('property', 'og:url', `${__SITE_URL__}${path}`));
    }
  }
  const schema = structuredData(path, page);
  if (schema) {
    tags.push(`<script data-seo type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.filter(Boolean).join('\n    ');
}
