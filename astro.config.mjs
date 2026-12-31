// @ts-check
import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://offer.rohan.run.place',
  compressHTML: false,
  build: { inlineStylesheets: 'always' }
});
