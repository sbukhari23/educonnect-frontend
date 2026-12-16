import { defineConfig, devices } from "@playwright/test";

// Set E2E_PORT when a dev server already holds 3000, or the tests would run against it.
const PORT = Number(process.env.E2E_PORT ?? 3000);
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`;
const live = process.env.E2E_LIVE === "1";

// Default run: mocks (MSW) in two viewports. `pnpm e2e:live` runs only the live project against a
// locally running backend (set BACKEND_ORIGIN in .env.local).
export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "on-first-retry" },
  projects: live
    ? [
        {
          name: "live",
          testDir: "./e2e/live",
          use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
        },
      ]
    : [
        {
          name: "mobile-360",
          testIgnore: "live/**",
          use: { ...devices["Pixel 5"], viewport: { width: 360, height: 740 } },
        },
        {
          name: "desktop-1440",
          testIgnore: "live/**",
          use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
        },
      ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: live
          ? `pnpm dev --port ${PORT}`
          : `${process.env.E2E_PREBUILT ? "" : "pnpm build && "}pnpm start --port ${PORT}`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 240_000,
        env: { NEXT_PUBLIC_API_MOCK: live ? "0" : "1", ENABLE_DEV_GALLERY: "1" },
      },
});
