import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4399', locale: 'en-GB', contextOptions: { reducedMotion: 'reduce' } },
  webServer: { command: 'node scripts/serve.mjs', env: { PORT: '4399' }, url: 'http://localhost:4399', reuseExistingServer: !process.env.CI },
});
