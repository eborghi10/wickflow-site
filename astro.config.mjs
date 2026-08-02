// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Project Pages: served from https://eborghi10.github.io/wickflow-site/
  // Moving to a custom domain later? Set site to 'https://wickflow.app',
  // delete `base`, and add public/CNAME containing the bare domain.
  site: 'https://eborghi10.github.io',
  base: '/wickflow-site',

  // Generates /sitemap-index.xml, referenced by public/robots.txt.
  integrations: [sitemap()],

  build: {
    // Emit /pricing/index.html so URLs work without a server rewriting them.
    format: 'directory'
  }
});
