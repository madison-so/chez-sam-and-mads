import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps every asset path relative, so the built site works on
// GitHub Pages (username.github.io/repo-name/) or any static host.
export default defineConfig({
  plugins: [react()],
  base: './',
});
