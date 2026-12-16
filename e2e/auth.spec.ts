import { expect, type Page, test } from "@playwright/test";

const password = (page: Page) => page.getByLabel(/^Password/);

async function logIn(page: Page, email: string) {
  await expect(page.getByRole("button", { name: "Log in" })).toBeEnabled();
  await page.getByLabel("University email").fill(email);
  await password(page).fill("password123");
  await page.getByRole("button", { name: "Log in" }).click();
}

test("register, then log out and log in again", async ({ page }) => {
  await page.goto("/register");
  await expect(page.getByRole("button", { name: "Create account" })).toBeEnabled();
  await page.getByLabel(/Full name/).fill("Zara Ali");
  await page.getByLabel(/University email/).fill("zara@university.edu");
  await password(page).fill("password123");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/c$/);

  await page.getByRole("button", { name: /account/i }).click();
  await page.getByRole("menuitem", { name: "Log out" }).click();
  await expect(page).toHaveURL(/\/login$/);

  await logIn(page, "mock-student@university.edu");
  await expect(page).toHaveURL(/\/home$/);
});

test("a wrong email gets one generic message", async ({ page }) => {
  await page.goto("/login");
  await logIn(page, "nobody@university.edu");
  await expect(page.getByText("Email or password is incorrect.")).toBeVisible();
});

test("a suspended account sees why", async ({ page }) => {
  await page.goto("/login");
  await logIn(page, "mock-suspended@university.edu");
  await expect(page).toHaveURL(/\/suspended$/);
  await expect(page.getByRole("heading", { name: "Reason" })).toBeVisible();
});

test("public pages do not scroll sideways", async ({ page }) => {
  for (const path of ["/", "/register", "/login", "/suspended", "/legal/privacy"]) {
    await page.goto(path);
    // A page can navigate again just after it loads, so measure again if it does.
    await expect(async () => {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }).toPass({ timeout: 10_000 });
  }
});
