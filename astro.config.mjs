// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://uid.ovh',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false, // EN at root (/dashboard), FR prefixed (/fr/dashboard)
      fallbackType: 'redirect',
    },
  },
  integrations: [
    react(),
    sitemap({
      // The dashboard is gated and noindex, keep it out of the sitemap.
      filter: (page) => !/\/dashboard\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
