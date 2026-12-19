// vitest.config.js
import { defineConfig, searchForWorkspaceRoot } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig({
  plugins: [vue()],
  server: {
    fs: {
      // TEST SITE ONLY: see vite.config.mjs.
      allow: [
        searchForWorkspaceRoot(process.cwd()),
        path.resolve(process.cwd(), '../site/office/api/texts'),
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.js', // Optional: setup file for test configuration
  },
});
