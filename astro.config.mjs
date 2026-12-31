// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  redirects: { '/fall-2026-base-camp-k-8': '/winter-spring-2027-base-camp-k-8' },
  vite: {
    plugins: [tailwindcss()],
  },
});
