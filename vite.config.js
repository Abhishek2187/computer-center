import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// viteSingleFile bundles the whole site (JS, CSS and photos) into one
// index.html, so `npm run build` produces a file you can open by double-clicking.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    assetsInlineLimit: 100000000,
    outDir: 'dist',
  },
});
