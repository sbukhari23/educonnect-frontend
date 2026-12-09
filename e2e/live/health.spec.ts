import { expect, test } from "@playwright/test";

// Runs only with `pnpm e2e:live` against a local backend, through the same-origin /api rewrite.
test("backend health responds through the rewrite", async ({ request }) => {
  const res = await request.get("/api/v1/health");
  expect(res.ok()).toBe(true);
});
