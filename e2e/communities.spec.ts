import { expect, test } from "@playwright/test";

test("browse courses, join one and open it", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("link", { name: "Object Oriented Programming" }),
  ).toBeVisible();

  await page.goto("/c");
  await page.getByRole("button", { name: "Join CS-220" }).click();
  await page.getByRole("link", { name: "Open CS-220" }).click();
  await expect(page.getByRole("heading", { name: "Database Systems" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask a question" }).first()).toBeVisible();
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
  await page.goto("/admin/communities");
  await expect(page.getByRole("heading", { name: "Courses", level: 1 })).toBeVisible();
  await page.getByRole("button", { name: "New course" }).click();
  await page.getByLabel(/Course code/).fill("se-300");
  await page.getByLabel(/Course name/).fill("Software Engineering");
  await page.getByRole("button", { name: "Create course" }).click();
  await expect(page.getByText("SE-300 · Software Engineering")).toBeVisible();
});

test("a non-member can read a course but not post in it", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await page.goto("/c?q=CS-220");
  await page.getByRole("link", { name: "Open CS-220" }).click();
  await expect(page.getByRole("button", { name: "Join CS-220" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask a question" })).toHaveCount(0);
  await page.getByRole("link", { name: "Resources", exact: true }).click();
  await expect(page.getByRole("link", { name: "Upload a resource" })).toHaveCount(0);
});
