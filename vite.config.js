import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Public origin used for canonical URLs, social images and the sitemap.
// Vercel supplies VERCEL_PROJECT_PRODUCTION_URL by itself; SITE_URL overrides it.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/+$/, '');

export default defineConfig({
  plugins: [react()],
  define: { __SITE_URL__: JSON.stringify(siteUrl) },
  server: {
    port: 5173,
    proxy: { '/api': `http://localhost:${process.env.PORT || 3001}` },
  },
});
