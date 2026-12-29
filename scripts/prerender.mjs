// Writes one HTML file per route, plus 404.html, robots.txt and sitemap.xml.
import fs from 'node:fs/promises';
import { render, seoRoutes, siteUrl } from '../.prerender/entry-server.js';

const template = await fs.readFile('dist/index.html', 'utf8');
const pages = [...Object.keys(seoRoutes).map((path) => [path, path === '/' ? 'index' : path.slice(1)]), ['/404', '404']];

for (const [path, file] of pages) {
  const { html, head } = await render(path);
  const page = template.replace('<!--seo-->', () => head).replace('<!--app-->', () => html);
  await fs.writeFile(`dist/${file}.html`, page);
}

const robots = ['User-agent: *', 'Allow: /'];
if (siteUrl) {
  const urls = Object.entries(seoRoutes)
    .filter(([, page]) => !page.noindex)
    .map(([path]) => `  <url><loc>${siteUrl}${path}</loc></url>`);
  await fs.writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  );
  robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
} else {
  console.warn('SITE_URL is not set: canonical tags, social images, JSON-LD and sitemap.xml were left out.');
}
await fs.writeFile('dist/robots.txt', `${robots.join('\n')}\n`);
console.log(`Prerendered ${pages.length} pages.`);
