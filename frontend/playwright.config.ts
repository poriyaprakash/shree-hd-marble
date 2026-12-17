import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: process.env.SHOWROOM_URL ?? "http://localhost:3000",
    channel: process.env.BROWSER_CHANNEL ?? "msedge",
  },
  workers: 1,
});
