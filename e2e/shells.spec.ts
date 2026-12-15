import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

async function signIn(page: Page, account: "student" | "admin" | "suspended", next = "/home") {
  await page.goto(`/login?next=${encodeURIComponent(next)}`);
  await page.getByRole("button", { name: `Sign in as ${account}` }).click();
}

async function expectAccessibleAndFits(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
}

test("a signed-out visitor is sent to log in, then back", async ({ page }) => {
  await page.goto("/c/CS-212");
  await expect(page).toHaveURL(/\/login\?next=%2Fc%2FCS-212$/);
  await expectAccessibleAndFits(page);
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page).toHaveURL(/\/c\/CS-212$/);
  await expect(page.getByRole("heading", { name: "Object Oriented Programming" })).toBeVisible();
});

test("the workspace shell is accessible and logs out", async ({ page }) => {
  await signIn(page, "student");
  await expect(page.getByRole("heading", { name: /Hello, / })).toBeVisible();
  await expectAccessibleAndFits(page);
  await page.getByRole("button", { name: "Account menu for Ayesha Khan" }).click();
  await page.getByRole("menuitem", { name: "Log out" }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.goto("/home");
  await expect(page).toHaveURL(/\/login\?next=%2Fhome$/);
});

test("a student is refused the admin area and an admin is not", async ({ page }) => {
  await signIn(page, "student");
  await expect(page.getByRole("heading", { name: /Hello, / })).toBeVisible();
  await page.goto("/admin/communities");
  await expect(page.getByRole("heading", { name: "You do not have access" })).toBeVisible();

  await signIn(page, "admin", "/admin/communities");
  await expect(page.getByRole("heading", { name: "Courses", level: 1 })).toBeVisible();
  await expectAccessibleAndFits(page);
});

test("a suspended account lands on the suspended page", async ({ page }) => {
  await signIn(page, "suspended");
  await expect(page).toHaveURL(/\/suspended$/);
});

test("public pages are accessible, and post-MVP reset is hidden", async ({ page }) => {
  await page.goto("/legal/terms");
  await expectAccessibleAndFits(page);
  const response = await page.goto("/forgot-password");
  expect(response?.status()).toBe(404);
});

test("unknown pages and lost connections are explained", async ({ page, context }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expectAccessibleAndFits(page);
  await context.setOffline(true);
  await expect(page.getByText("You are offline")).toBeVisible();
  await context.setOffline(false);
  await expect(page.getByText("You are offline")).toBeHidden();
});

test("button-styled links stay readable on hover", async ({ page }) => {
  await page.goto("/");
  for (const name of ["Log in", "Register"]) {
    const header = page.getByRole("navigation", { name: "Account" });
    const link = header.getByRole("link", { name, exact: true });
    await link.hover();
    await expect(link).toHaveCSS("text-decoration-line", "none");
    await expectAccessibleAndFits(page);
  }
});
