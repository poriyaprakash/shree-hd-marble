// Launched by SessionIntegrationTest with an isolated database and ephemeral credentials.
import { chromium, expect } from "@playwright/test";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as pause } from "node:timers/promises";
import process from "node:process";
import { readFileSync } from "node:fs";

const [email, password, recovery] = readFileSync(0, "utf8").split("\n");
if (
  !email?.endsWith("@example.invalid") ||
  !process.env.BACKEND_PORT ||
  !recovery
) {
  throw Error("Run this using the isolated Spring integration suite.");
}
const probe = createServer();
probe.listen(0, "localhost");
await once(probe, "listening");
const { port } = probe.address();
probe.close();
await once(probe, "close");
const url = "http://localhost:" + port;
const next = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "localhost",
    "-p",
    String(port),
  ],
  {
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "inherit", "inherit"],
  },
);
let browser;
let stage = "Next startup";
try {
  for (let i = 0; i < 30; i++) {
    if (next.exitCode !== null) throw Error();
    try {
      if ((await globalThis.fetch(url)).ok) break;
    } catch {
      /* server warming up */
    }
    await pause(300);
  }
  stage = "browser startup";
  browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL ?? "msedge",
  });
  const page = await browser.newPage();
  page.on("response", (r) => {
    if (r.status() >= 400)
      process.stderr.write(
        "HTTP " +
          r.status() +
          " " +
          new globalThis.URL(r.url()).pathname +
          "\n",
      );
  });
  page.setDefaultTimeout(20000);
  stage = "password";
  await page.goto(url);
  stage = "password form";
  await page.getByLabel("Email address").fill(email);
  await page.locator("#password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  stage = "password response";
  await expect(page.getByLabel("Verification code")).toBeVisible();
  stage = "pending permission";
  expect((await page.request.get(url + "/api/v1/public/home")).status()).toBe(
    403,
  );
  stage = "verification";
  await page.getByLabel("Verification code").fill(recovery);
  await page.getByRole("button", { name: "Verify code" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Rooted in nature. Made for your space.",
  );
  stage = "catalogue";
  await page.getByRole("link", { name: "Explore collections" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Collections",
  );
  await page.getByRole("link", { name: "Shree H.D. Marble home" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Rooted in nature. Made for your space.",
  );
  await page.locator("summary:visible").filter({ hasText: "Account" }).click();
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
  stage = "audit permissions";
  if (process.env.TEST_ROLE === "SUPER_ADMIN") {
    await page.getByRole("link", { name: "Review security activity" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Security activity",
    );
    await expect(
      page.getByText("Second factor verified").first(),
    ).toBeVisible();
  } else {
    await expect(
      page.getByRole("link", { name: "Review security activity" }),
    ).toHaveCount(0);
    expect(
      (await page.request.get(url + "/api/v1/admin/security/events")).status(),
    ).toBe(403);
  }
  stage = "logout";
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Welcome back",
  );
  expect((await page.request.get(url + "/api/v1/public/home")).status()).toBe(
    401,
  );
} catch (error) {
  process.stderr.write(
    String(error.name) +
      " " +
      (error.stack?.split("\n").find((line) => line.includes("staff.mjs:")) ??
        "") +
      "\n",
  );
  process.stderr.write("Staff browser test failed during " + stage + "\n");
  process.exitCode = 1;
} finally {
  await browser?.close();
  next.kill();
}
