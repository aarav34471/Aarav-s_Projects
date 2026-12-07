import react from '@vitejs/plugin-react';
import autoprefixer from 'autoprefixer';
import browserslistToEsbuild from 'browserslist-to-esbuild';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  envPrefix: 'REACT_APP_',
  base: process.env.PUBLIC_URL || '/',
  server: {
    host: process.env.HOST,
    port: Number(process.env.PORT || 3000),
    strictPort: true,
    watch: { usePolling: process.env.CHOKIDAR_USEPOLLING === 'true' },
  },
  css: {
    postcss: { plugins: [autoprefixer()] },
  },
  build: {
    outDir: 'build',
    target: browserslistToEsbuild(),
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
});
