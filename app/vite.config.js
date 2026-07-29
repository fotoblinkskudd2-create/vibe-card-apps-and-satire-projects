import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // Emitted into the Express app's static folder so `npm run dev` at the
    // repo root serves the learner on /vibeduo/ alongside the card API.
    outDir: '../public/vibeduo',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:3000' },
  },
});
