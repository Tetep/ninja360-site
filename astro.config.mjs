import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ninja360.net',   // canonical origin — drives sitemap + canonical tags
  trailingSlash: 'never',         // live slugs are flat: /about, never /about/
  build: { format: 'file' },      // emit about.html (served at /about) instead of about/index.html
  integrations: [sitemap()],
});
