// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { SITE } from './src/data/site.js';

// https://astro.build/config
export default defineConfig({
  // Domínio oficial do site. Trocar em src/data/site.js (um lugar só).
  site: SITE.url,
  // Saída estática pura: o Cloudflare Pages serve a pasta dist/ direto.
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
