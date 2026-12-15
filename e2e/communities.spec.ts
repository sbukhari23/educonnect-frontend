import { expect, test } from "@playwright/test";

test("browse courses, join one and open it", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Object Oriented Programming" })).toBeVisible();

  await page.getByRole("link", { name: "Browse courses" }).first().click();
  await page.getByRole("button", { name: "Join CS-220" }).click();
  await page.getByRole("link", { name: "Open CS-220" }).click();
  await expect(page.getByRole("heading", { name: "Database Systems" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask a question" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Resources" })).toBeVisible();
});

test("courses do not scroll sideways", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await page.goto("/c");
  await expect(page.getByRole("heading", { name: "Calculus" })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("an administrator creates a course", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as admin" }).click();
  await page.getByRole("link", { name: "Admin" }).first().click();
  await expect(page.getByRole("heading", { name: "Courses" })).toBeVisible();
  await page.getByRole("button", { name: "New course" }).click();
  await page.getByLabel(/Course code/).fill("se-300");
  await page.getByLabel(/Course name/).fill("Software Engineering");
  await page.getByRole("button", { name: "Create course" }).click();
  await expect(page.getByText("SE-300 · Software Engineering")).toBeVisible();
});
