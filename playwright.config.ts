import { defineConfig, devices } from "@playwright/test";

const args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"];
export default defineConfig({
  testDir: "tests/e2e",
  timeout: process.env.CI ? 120_000 : 60_000,
  workers: process.env.CI ? 2 : 3,
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://localhost:3400", launchOptions: { args } },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "npx next start -p 3400", url: "http://localhost:3400", reuseExistingServer: !process.env.CI },
});
