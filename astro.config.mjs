import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ai-media-site-pollo.pages.dev',
  trailingSlash: 'always',
  build: {
    assets: 'assets',
  },
});