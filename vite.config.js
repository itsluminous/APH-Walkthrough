import { defineConfig } from 'vite';

// APH Walkthrough — Vite config.
// base: './' so the built app works under any subpath (GitHub Pages project URL included).
// build.outDir: 'docs' so GitHub Pages can serve directly from main:/docs with no Actions run
// required (the workflow in .github/workflows/pages.yml rebuilds + deploys the same output too).
export default defineConfig({
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  assetsInclude: ['**/*.hdr'],
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
