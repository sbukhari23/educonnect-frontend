import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const themes = ["light", "dark"] as const;

async function open(page: Page, theme: (typeof themes)[number]) {
  await page.goto("/dev/components");
  if (theme === "dark") {
    await page.getByRole("button", { name: "Dark theme" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    // Let colour transitions finish before contrast is measured.
    await page.waitForTimeout(300);
  }
}

async function violations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  return results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`);
}

const overflows = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

for (const theme of themes) {
  test(`component gallery is accessible and fits the viewport (${theme})`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    await open(page, theme);
    expect(await violations(page)).toEqual([]);
    expect(await overflows(page)).toBe(false);
    expect(errors).toEqual([]);
  });

  test(`open overlays are accessible and fit the viewport (${theme})`, async ({ page }) => {
    await open(page, theme);
    const overlays = [
      { trigger: "Open dialog", role: "dialog" },
      { trigger: "Open sheet", role: "dialog" },
      { trigger: "Leave community", role: "alertdialog" },
      { trigger: "What is this?", role: "dialog" },
      { trigger: "More actions", role: "menu" },
      { trigger: "Show error toast", role: "listitem" },
    ] as const;
    for (const { trigger, role } of overlays) {
      await page.getByRole("button", { name: trigger, exact: true }).click();
      const panel =
        role === "listitem"
          ? page.getByRole("listitem").filter({ hasText: "Upload failed" })
          : page.getByRole(role);
      await expect(panel).toBeVisible();
      const box = (await panel.boundingBox())!;
      expect(box.x, trigger).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, trigger).toBeLessThanOrEqual(page.viewportSize()!.width);
      // Radix hides the rest of the page from screen readers while a modal is open.
      expect(await violations(page), trigger).toEqual([]);
      if (role === "listitem") await page.getByRole("button", { name: "Dismiss" }).click();
      else await page.keyboard.press("Escape");
      await expect(panel).toBeHidden();
    }
  });
}

test("every control in the gallery is at least 44 px", async ({ page }) => {
  await open(page, "light");
  const small = await page.evaluate(() => {
    const controls = document.querySelectorAll<HTMLElement>(
      "button, a[href], input, select, textarea, [role=tab]",
    );
    return [...controls].flatMap((control) => {
      // A checkbox or radio is pressed through its label.
      const target = control.matches("[type=checkbox], [type=radio]")
        ? (control.closest("label") ?? control)
        : control;
      const { width, height } = target.getBoundingClientRect();
      // Skip hidden controls, and links inside a sentence (WCAG 2.5.8 exception).
      if (width === 0 || control.matches("p a")) return [];
      if (width >= 44 && height >= 44) return [];
      const name = control.getAttribute("aria-label") ?? control.textContent?.trim();
      return [`${control.tagName} "${name}" ${Math.round(width)}x${Math.round(height)}`];
    });
  });
  expect(small).toEqual([]);
});

test("reflows at 320 px without sideways scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, "light");
  expect(await overflows(page)).toBe(false);
});
