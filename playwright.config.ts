import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  retries: 0,
  use: { channel: 'chrome', trace: 'retain-on-failure' },
  projects: [
    { name: 'local', use: { baseURL: 'http://localhost:4200' } },
    // The same purchase in the version that our customers get.
    { name: 'online', testMatch: 'purchase.spec.ts', use: { baseURL: 'http://localhost:4220' } },
  ],
  webServer: [
    {
      command: 'npm run api',
      url: 'http://localhost:4510/api/products',
      reuseExistingServer: true,
    },
    { command: 'npm start', url: 'http://localhost:4200', reuseExistingServer: true },
    { command: 'node e2e/serve-online.mjs', url: 'http://localhost:4220' },
  ],
});
