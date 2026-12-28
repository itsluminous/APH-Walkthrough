import { defineConfig } from 'vite';
// base './' lets the build run under any path (GitHub Pages project URL included); docs/ is what Pages serves.
export default defineConfig({ base: './', build: { outDir: 'docs', emptyOutDir: true, chunkSizeWarningLimit: 1200 }, server: { host: '127.0.0.1', port: 5173 }, preview: { host: '127.0.0.1', port: 4173 } });
