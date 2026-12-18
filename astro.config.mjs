import { defineConfig } from 'astro/config';
import { site } from './site.config.mjs';

export default defineConfig({
  site: site.origin,
  base: site.base || '/',
  output: 'static',
  // Keep whitespace around inline links exactly as written in the templates.
  compressHTML: false,
});
