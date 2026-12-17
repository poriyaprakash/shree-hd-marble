import { expect, test } from "@playwright/test";

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test("Private access at " + width + "px", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.setViewportSize({ width, height: width < 768 ? 844 : 940 });
    const response = await page.goto("/");
    expect(response?.headers()["cache-control"]).toContain("no-store");
    expect(response?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.getByRole("heading")).toHaveText("Welcome back");
    await expect(
      page.getByText("Rooted in nature.", { exact: false }),
    ).toHaveCount(0);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.getByRole("button", { name: "Show password" }).click();
    await expect(page.locator("#password")).toHaveAttribute("type", "text");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    expect(errors).toEqual([]);
    if (width === 1440 || width === 390) {
      await page.reload();
      await page.screenshot({
        path: "test-results/entry-" + width + ".png",
        fullPage: true,
      });
    }
  });
}

test("Generic sign-in failure through same-origin API", async ({ page }) => {
  await page.goto("/");
  await page
    .getByLabel("Email address")
    .fill("unknown-" + Date.now() + "@example.invalid");
  await page.locator("#password").fill("incorrect");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText(/Check your email and password/)).toBeVisible();
  const cookies = await page.context().cookies();
  expect(
    cookies.some(
      (c) => c.name === "SESSION" && c.httpOnly && c.sameSite === "Lax",
    ),
  ).toBe(true);
});

test("Reject forged requests and unknown proxy paths", async ({ request }) => {
  const forged = await request.post("/api/v1/auth/login", {
    form: { username: "test", password: "invalid" },
    headers: { origin: "https://example.invalid" },
  });
  expect(forged.status()).toBe(403);
  expect((await request.get("/api/v1/admin/users")).status()).toBe(404);
  expect((await request.get("/api/v1/public/home")).status()).toBe(401);
});
