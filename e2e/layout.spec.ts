import { expect, type Page, test } from "@playwright/test";

const LONG = "Supercalifragilisticexpialidocious_".repeat(4);

const overflow = (page: Page) =>
  page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });

async function openCourse(page: Page) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in as student" }).click();
  await page.getByRole("link", { name: "Object Oriented Programming" }).first().click();
  await expect(page.getByRole("heading", { name: "Object Oriented Programming" })).toBeVisible();
}

test("a long unbroken title does not widen the page", async ({ page }) => {
  await openCourse(page);
  await page.getByRole("link", { name: "Ask a question" }).click();
  await page.getByLabel(/^Title/).fill(LONG);
  await page.getByRole("textbox", { name: /^Details/ }).fill(LONG);
  await page.getByRole("button", { name: "Post question" }).click();
  await expect(page.getByText("No answers yet.")).toBeVisible();
  expect(await overflow(page)).toBe(0);
});

test("course codes fit inside the narrow tablet sidebar", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await openCourse(page);
  const nav = page.getByRole("navigation", { name: "Main" });
  expect(await nav.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  for (const link of await nav.getByRole("link").all()) {
    expect(await link.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  }
});

test("the admin header stays on one line on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/login?next=%2Fadmin%2Fcommunities");
  await page.getByRole("button", { name: "Sign in as admin" }).click();
  const back = page.getByRole("link", { name: "Back to workspace" });
  await expect(back).toBeVisible();
  const logo = await page.getByRole("banner").getByRole("link").first().boundingBox();
  const link = await back.boundingBox();
  expect(Math.abs(logo!.y + logo!.height / 2 - (link!.y + link!.height / 2))).toBeLessThan(8);
});
