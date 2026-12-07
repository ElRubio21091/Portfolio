// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  i18n: {
    // Inglés por defecto (en la raíz "/"); español en "/es/" y catalán en "/ca/".
    locales: ['en', 'es', 'ca'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
