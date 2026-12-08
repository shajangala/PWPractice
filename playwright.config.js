// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect:{
    timeout: 50000,
  },
  retries:1,
  workers: 2,
  reporter:'html',
  use:{
    headless: true,
    screenshot:'only-on-failure',
    trace:'on-first-retry',
  },
  projects:[
      {
        name:'chromium',
        use:{...devices['Desktop Chrome']}
      },
      {
        name:'Firefox',
        use:{...devices['Desktop Firefox']}
      },
      {
        name: 'Mobile emulation',
        use:{...devices['iPhone 13']},
      },

  ],
});

