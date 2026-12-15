import { expect, test } from "@playwright/test";

test("the mock worker answers API calls in the browser", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, / })).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const response = await fetch("/api/v1/communities");
        return response.ok ? (await response.json()).meta.total : response.status;
      }),
    )
    .toBe(4);
});
