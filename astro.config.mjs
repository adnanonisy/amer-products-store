import { defineConfig } from 'astro/config';

// BASE_PATH is set by the GitHub Pages workflow (/repo-name). Locally the site runs at /.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4330',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
