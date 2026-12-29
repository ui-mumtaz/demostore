import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  retries: 0,
  use: { baseURL: 'http://localhost:4200', channel: 'chrome', trace: 'retain-on-failure' },
  webServer: [
    {
      command: 'npm run api',
      url: 'http://localhost:4510/api/products',
      reuseExistingServer: true,
    },
    { command: 'npm start', url: 'http://localhost:4200', reuseExistingServer: true },
  ],
});
