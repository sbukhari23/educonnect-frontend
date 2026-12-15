import { expect, type Page, test } from "@playwright/test";

async function openResources(page: Page) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await page.getByRole("link", { name: "Object Oriented Programming" }).first().click();
  await page.getByRole("link", { name: "Resources", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Past paper 2025" })).toBeVisible();
}

test("browse resources and open one with a preview", async ({ page }) => {
  await openResources(page);
  await page.getByLabel("File type").selectOption("image");
  await expect(page.getByRole("link", { name: "Inheritance diagram" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Past paper 2025" })).toHaveCount(0);
  await page.getByRole("link", { name: "Inheritance diagram" }).click();
  await expect(page.getByRole("img", { name: "Inheritance diagram" })).toBeVisible();
});

test("upload a resource in two steps", async ({ page }) => {
  await openResources(page);
  await page.getByRole("link", { name: "Upload a resource" }).click();
  await page.getByLabel(/^Title/).fill("Week 5 notes");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Step 2 of 2: File")).toBeVisible();
  await page.locator("input[type=file]").setInputFiles({
    name: "week-5.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4 mock"),
  });
  await page.getByRole("button", { name: "Publish resource" }).click();
  await expect(page.getByRole("heading", { name: "Week 5 notes" })).toBeVisible();
  await expect(page.getByText(/^PDF, /)).toBeVisible();
});
