import { expect, type Page, test } from "@playwright/test";

async function openCourse(page: Page) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await page
    .getByRole("link", { name: /^Open CS-212/ })
    .or(page.getByRole("link", { name: /CS-212/ }).first())
    .first()
    .click();
  await expect(page.getByRole("heading", { name: "Object Oriented Programming" })).toBeVisible();
}

test("read a thread, vote and answer", async ({ page }) => {
  await openCourse(page);
  await page.getByRole("link", { name: "How do virtual functions work?" }).click();
  await expect(page.getByText("2 answers")).toBeVisible();

  const vote = page.getByRole("group", { name: "Vote on this answer" }).first();
  await vote.getByRole("button", { name: "Upvote" }).click();
  await expect(vote.getByRole("status")).toHaveText(/3/);

  await page
    .getByRole("textbox", { name: /Write your answer/ })
    .fill("Dispatch happens at run time.");
  await page.getByRole("button", { name: "Post answer" }).click();
  await expect(page.getByText("3 answers")).toBeVisible();
});

test("ask a question", async ({ page }) => {
  await openCourse(page);
  await page.getByRole("link", { name: "Ask a question" }).click();
  await page.getByLabel(/^Title/).fill("What does final mean?");
  await page.getByRole("textbox", { name: /^Details/ }).fill("On a class and on a method.");
  await page.getByRole("button", { name: "Post question" }).click();
  await expect(page.getByRole("heading", { name: "What does final mean?" })).toBeVisible();
  await expect(page.getByText("No answers yet.")).toBeVisible();
});
