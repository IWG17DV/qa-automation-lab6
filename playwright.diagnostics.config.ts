import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './diagnostics',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
    ...devices['Desktop Chrome'],
  },
});
