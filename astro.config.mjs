import { defineConfig } from 'astro/config';

// GitHub Pages serves /links from links.html with no redirect, so pages keep their short URLs.
export default defineConfig({
  site: 'https://vitormelo.dev',
  trailingSlash: 'ignore',
  build: { format: 'preserve', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
