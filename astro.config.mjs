// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import { siteConfig } from './src/config/site.config.ts';

// https://astro.build/config
export default defineConfig({
  site: siteConfig.url,
  integrations: [react(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
});
