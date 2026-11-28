import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL: e.g. https://paritosh25102000.github.io  (no path, lowercase)
// BASE_PATH: '/' for a user-site repo (Paritosh25102000.github.io); '/repo-name' for a project repo
// GitHub Pages hostnames are lowercase, so keep SITE_URL lowercase.
const site = process.env.SITE_URL || 'https://paritosh25102000.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
