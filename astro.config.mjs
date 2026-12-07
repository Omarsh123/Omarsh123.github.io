// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkHideTodos from './src/lib/remark-hide-todos.mjs';

// Placeholders show in `astro dev` and are stripped from the built site (see src/lib/flags.ts).
const todoFlag = process.env.PUBLIC_SHOW_TODOS;
const showTodos = todoFlag ? todoFlag !== 'false' : process.argv.includes('dev');

// Production address (GitHub Pages). It is used for canonical URLs, Open Graph tags and the sitemap.
const SITE_URL = process.env.SITE_URL ?? 'https://omarsh123.github.io';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  markdown: { remarkPlugins: showTodos ? [] : [remarkHideTodos] },
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
