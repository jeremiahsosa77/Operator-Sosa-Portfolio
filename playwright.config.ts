import { defineConfig } from "@playwright/test";
const baseURL = process.env.BASE_URL || "http://127.0.0.1:3033";
export default defineConfig({
  testDir: "./tests/e2e",
  workers: 2,
  timeout: 45000,
  reporter: "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    reducedMotion: "reduce",
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run start -- --hostname 127.0.0.1 --port 3033",
        url: baseURL,
        timeout: 90000,
        reuseExistingServer: false,
      },
});
