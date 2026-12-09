// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import checkPages from './scripts/check-pages.mjs';

// Static output: every page is plain HTML, served by Cloudflare's edge. No adapter needed.
// Redirects live in public/_redirects (Cloudflare reads it directly), not in this file.
export default defineConfig({
  // The live address, used for the sitemap and canonical links. Change it per client.
  site: 'https://www.example.com',
  trailingSlash: 'always',
  // Start loading the next page when a visitor hovers a link.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Small sites: inline the CSS so the first paint doesn't wait on a stylesheet request.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap(), checkPages()],
});
