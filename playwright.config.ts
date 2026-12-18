import { loadEnvConfig } from "@next/env";
import { defineConfig } from "@playwright/test";
loadEnvConfig(process.cwd());
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3100",
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 60000,
    env: { PORTFOLIO_DB_SCHEMA: "bedanie_portfolio_e2e" },
  },
});
