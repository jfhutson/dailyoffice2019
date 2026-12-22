// vitest.config.js
import { defineConfig, searchForWorkspaceRoot } from 'vite';
import vue from '@vitejs/plugin-vue';
import { configDefaults } from 'vitest/config';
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
    exclude: [...configDefaults.exclude, 'tests/playwright/**'],
    // Makes jsdom once per worker, not once per file: over twice as fast.
    pool: 'vmThreads',
    setupFiles: './vitest.setup.js', // Optional: setup file for test configuration
  },
});
