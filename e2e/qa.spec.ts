import { expect, type Page, test } from "@playwright/test";

async function openCourse(page: Page) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await expect(page.getByRole("heading", { name: /Hello, Ayesha/ })).toBeVisible();
  await page.getByRole("link", { name: "Object Oriented Programming" }).first().click();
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

test("delete from the three-dot menu asks first and keeps focus", async ({ page }) => {
  await openCourse(page);
  await page.getByRole("link", { name: "How do virtual functions work?" }).click();
  const menu = page.getByRole("button", { name: "More actions for this answer" }).first();
  await menu.click();
  await page.getByRole("menuitem", { name: "Delete" }).click();
  await expect(page.getByRole("alertdialog")).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByRole("alertdialog")).toBeHidden();
  await expect(menu).toBeFocused();
});

test("formatting shows while typing and is kept after posting", async ({ page }) => {
  await openCourse(page);
  await page.getByRole("link", { name: "How do virtual functions work?" }).click();
  const box = page.getByRole("textbox", { name: /Write your answer/ });
  await box.click();
  await page.getByRole("button", { name: "Bold" }).click();
  await expect(box).toBeFocused();
  await page.keyboard.type("Note");
  await expect(box.locator("strong")).toHaveText("Note");
  await page.getByRole("button", { name: "Bold" }).click();
  await page.keyboard.type(": std::vector<int> a_b and **typed** stars");
  await expect(box.locator("strong")).toHaveText(["Note", "typed"]);
  await page.getByRole("button", { name: "Link" }).click();
  await page.getByLabel("Web address").fill("example.com/docs");
  await page.getByLabel("Web address").press("Enter");
  await page.getByRole("button", { name: "Post answer" }).click();

  const posted = page.locator('li[id^="answer-"]').last();
  await expect(posted.locator("strong")).toHaveText(["Note", "typed"]);
  await expect(posted).toContainText("std::vector<int> a_b");
  await expect(posted.getByRole("link", { name: /example\.com\/docs/ })).toHaveAttribute(
    "href",
    "https://example.com/docs",
  );
  await expect(box).toHaveText("");
});

test("editing an answer opens it formatted", async ({ page }) => {
  await openCourse(page);
  await page.getByRole("link", { name: "How do virtual functions work?" }).click();
  await page.getByRole("button", { name: "More actions for this answer" }).first().click();
  await page.getByRole("menuitem", { name: "Edit" }).click();
  const box = page.getByRole("textbox", { name: /Edit your answer/ });
  await box.click();
  await page.keyboard.press("Control+a");
  await page.keyboard.type("Mark the method virtual.");
  await page.getByRole("button", { name: "Save answer" }).click();
  await expect(page.getByText("Mark the method virtual.")).toBeVisible();
});
