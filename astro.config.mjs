import { defineConfig, passthroughImageService } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "tailwindcss";

export default defineConfig({
  site: 'https://lente.com.mx',
  compressHTML: true,
  build: { inlineStylesheets: "never" },
  image: { service: passthroughImageService() },
  vite: { css: { postcss: { plugins: [tailwind()] } } },
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
