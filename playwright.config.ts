import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 60000,
  retries: 1, // Set retries here at the root level
  reporter: [
    // ["list"], // Console output
    ["html", { outputFolder: "playwright-report", open: "always" }], // HTML report
    //["junit", { outputFile: "junit-results.xml" }], // JUnit XML
  ],
  use: {
    headless: false,
    //viewport: { width: 1280, height: 720 },
    //
    screenshot: "on",
    trace: "on",
    video: "on",
    launchOptions: {
      args: ["--start-maximized"],
    },
  },

  projects: [
    // Desktop Browsers
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },

    // Branded Browsers
    {
      name: "Microsoft Edge",
      use: { ...devices["Desktop Edge"], channel: "msedge" },
    },
    {
      name: "Google Chrome",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },

    // Mobile Emulation
    {
      name: "Mobile Chrome",
      use: { ...devices["Pixel 5"] },
    },
    {
      name: "Mobile Safari",
      use: { ...devices["iPhone 12"] },
    },
  ],
});
