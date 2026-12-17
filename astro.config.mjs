import { defineConfig } from 'astro/config';

// SITE_URL is the public address, needed for the canonical link and link previews.
// BASE_PATH is only needed when the site lives in a subfolder, such as on github.io.
export default defineConfig({
  site: process.env.SITE_URL || process.env.URL || undefined,
  base: process.env.BASE_PATH || '/',
});
