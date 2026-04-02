import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: false,
  retries: 0,
  reporter: [['html'], ['list']],

  use: {
    // ポート8080 = atrs-1.8.1.SP1.RELEASE（正常版）環境
    baseURL: 'http://localhost:8080/atrs/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    // ブラウザを表示しながら実行したい場合は headless: false に変更
    headless: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
