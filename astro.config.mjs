import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel';

export default defineConfig({
  integrations: [react(), mdx()],
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});
