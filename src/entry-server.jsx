import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { routes } from './App.jsx';
import { renderSeo } from './utils/seo.js';

export { seoRoutes } from './data/seo.js';
export const siteUrl = __SITE_URL__;

/** Render one path to HTML. Used only by scripts/prerender.mjs at build time. */
export async function render(path) {
  const { query, dataRoutes } = createStaticHandler(routes);
  const context = await query(new Request(`http://localhost${path}`));
  const router = createStaticRouter(dataRoutes, context);
  return {
    html: renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />),
    head: renderSeo(path),
  };
}
