// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site:'https://srperera.com',
  vite: {
    plugins: [tailwindcss()]
  },

  // Spanish pages are built under /es/ and served at the unprefixed URL by functions/_middleware.ts (one URL per
  // page, language from the browser: DECISIONS 2026-10-28); copy in src/data/site.ts and site.es.ts.
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },

  // /welcome, /guia and /vault/join are noindex, so they stay out of the sitemap; /es/ is internal (never public).
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes('/welcome') &&
        !page.includes('/guia') &&
        !page.includes('/vault/') &&
        !new URL(page).pathname.startsWith('/es/'),
    }),
  ]
});