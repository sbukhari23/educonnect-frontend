import { expect, test } from "@playwright/test";

test("search finds a question and opens it", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await page.getByRole("searchbox").first().fill("past paper");
  await page.keyboard.press("Enter");
  await expect(page.getByText("AI-ranked")).toBeVisible();
  await page.getByRole("link", { name: "Past paper 2025" }).click();
  await expect(page.getByRole("heading", { name: "Past paper 2025" })).toBeVisible();
});

test("nothing found offers to ask the question", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await page.getByRole("searchbox").first().fill("zzzz");
  await page.keyboard.press("Enter");
  await expect(page.getByText("No results for “zzzz”")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask in CS-212" })).toBeVisible();
});
