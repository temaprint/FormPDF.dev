// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    site: 'https://formpdf.dev', // укажи свой домен без / в конце
    integrations: [sitemap()],
});
