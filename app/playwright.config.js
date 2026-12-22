import { defineConfig, devices } from '@playwright/test';

/*
  Browser tests: only what jsdom can't show (canvas, fonts, layout, real
  downloads). Everything else belongs in tests/unit. The API is imitated (see
  tests/playwright/api.js), so no server or connection is needed.
*/
const port = 5186; // Not the dev server's 5176, so both can run.

export default defineConfig({
  testDir: './tests/playwright',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}/`,
    serviceWorkers: 'block',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npx vite --host 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}/`,
    env: { VITE_API_URL: 'https://api.test/' },
  },
});
