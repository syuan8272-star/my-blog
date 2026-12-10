import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tally.app',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});