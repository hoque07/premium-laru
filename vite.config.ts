import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // GitHub Pages repository path-এর জন্য relative assets
  base: './',

  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    open: '/#/',
  },

  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
    open: '/#/',
  },

  build: {
    sourcemap: false,
    cssCodeSplit: true,
  },
});