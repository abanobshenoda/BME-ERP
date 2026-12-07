import { defineConfig, devices } from '@playwright/test';

const webBaseURL =
  process.env.PLAYWRIGHT_WEB_BASE_URL ?? 'http://127.0.0.1:3000';
const apiBaseURL =
  process.env.PLAYWRIGHT_API_BASE_URL ?? 'http://127.0.0.1:4000';
const reuseExistingServer = !process.env.CI;

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'web',
      testMatch: '**/web.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: webBaseURL,
      },
    },
    {
      name: 'api',
      testMatch: '**/api.spec.ts',
      use: {
        baseURL: apiBaseURL,
      },
    },
    {
      name: 'login',
      testMatch: '**/login.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: webBaseURL,
      },
    },
  ],
  webServer: [
    {
      command:
        'pnpm --filter @bme-erp/web exec next dev --hostname 127.0.0.1 --port 3000',
      url: webBaseURL,
      reuseExistingServer,
      timeout: 120_000,
    },
    {
      command: 'pnpm --filter @bme-erp/api start:dev',
      url: apiBaseURL,
      env: {
        NODE_ENV: 'test',
        PORT: '4000',
      },
      reuseExistingServer,
      timeout: 120_000,
    },
  ],
});
