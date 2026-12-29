import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  /* React rarely changes, so its own file stays cached when the site is updated. */
  build: { chunkSizeWarningLimit: 600, rollupOptions: { output: { manualChunks: { react: ['react', 'react-dom'] } } } },
});