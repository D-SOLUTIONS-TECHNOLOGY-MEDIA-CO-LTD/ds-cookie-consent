// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: __dirname,
  testMatch: /.*\.spec\.js/,
  timeout: 90_000,
  workers: 1, // tests share one WordPress database and the per-IP log rate limit
  retries: process.env.CI ? 1 : 0, // one retry on CI absorbs a flaky login; locally a failure shows at once
  reporter: [['list']],
  use: {
    baseURL: process.env.DSCC_BASE_URL || 'http://localhost:8888',
    trace: 'off',
    locale: 'vi-VN',
  },
});
