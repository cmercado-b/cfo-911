// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow
// (for example https://<user>.github.io and /cfo-911).
// Locally both fall back to the site root.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.cfo-911.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
