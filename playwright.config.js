import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.js',
  forbidOnly: !!process.env.CI,
  use: { baseURL: 'http://localhost:8040', trace: 'retain-on-failure' },
  webServer: { command: 'npm start', url: 'http://localhost:8040', reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
});
