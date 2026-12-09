import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  workers: 1,
  retries: 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { browserName: "chromium", baseURL: "http://127.0.0.1:4173", trace: "retain-on-failure" },
  webServer: [
    {
      command: "pnpm start:api",
      url: "http://127.0.0.1:3001/api/health",
      env: { CALENDAR_DB_PATH: ":memory:" },
      reuseExistingServer: false,
      timeout: 60_000,
    },
    {
      command: "pnpm preview:web",
      url: "http://127.0.0.1:4173",
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
