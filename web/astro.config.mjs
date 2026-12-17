import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Encara no hi ha pàgina d'inici: l'arrel porta al primer servei.
  redirects: {
    '/': '/serveis/seo-geo/',
  },

  // La lletra ve del paquet d'npm. Astro la carrega sense que la pàgina es mogui.
  fonts: [
    {
      name: 'Geist',
      cssVariable: '--font-geist',
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            src: ['@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/geist/files/geist-latin-wght-italic.woff2'],
            weight: '100 900',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
