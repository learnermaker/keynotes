import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` → dist/ (serve with `npm run preview`).
// `npm run build:single` → dist-single/index.html: one self-contained file
// (JS, CSS and fonts inlined) that can be opened offline on the venue laptop.
export default defineConfig(({ mode }) => ({
  // GitHub Pages serves from /keynotes/, Vercel from /
  base: process.env.GITHUB_ACTIONS ? '/keynotes/' : './',
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096,
    // Three.js chunk is large but already lazy-loaded; suppress warning
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Keep Three.js in its own chunk for better caching
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
}));
