import { defineConfig } from 'vite';

// Le site est servi sous https://<compte>.github.io/van/
export default defineConfig({
  base: '/van/',
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
});
