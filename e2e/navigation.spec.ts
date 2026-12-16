import { expect, test } from "@playwright/test";

test("My courses opens from the navigation, and Back returns", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await page.getByRole("link", { name: /^(My courses|Courses)$/ }).click();
  await expect(page.getByRole("heading", { name: "My courses", level: 1 })).toBeVisible();
  await page.getByRole("button", { name: "Archived" }).click();
  await expect(page).toHaveURL(/status=archived/);
  await page.getByRole("button", { name: "All" }).click();
  await page.getByRole("main").getByRole("link", { name: "Object Oriented Programming" }).click();
  await page.getByRole("link", { name: "Back" }).click();
  await expect(page).toHaveURL(/\/my-courses/);
});
