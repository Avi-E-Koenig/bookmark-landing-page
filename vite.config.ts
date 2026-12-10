import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// base './' so the build works from the GitHub Pages sub-path (/bookmark-landing-page/)
export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
});
