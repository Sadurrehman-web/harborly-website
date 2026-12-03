import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Update `site` after the first Vercel deployment if the final URL differs.
export default defineConfig({
  site: 'https://harborly-website.vercel.app',
  integrations: [sitemap()],
  build: { format: 'directory' },
  compressHTML: true,
});