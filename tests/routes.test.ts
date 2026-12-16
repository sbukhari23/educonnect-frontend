import { describe, expect, it } from "vitest";

import { features } from "@/lib/features";
import { isProtectedPath, routes, safeNext } from "@/lib/routes";

describe("routes", () => {
  it("keeps every post-MVP feature off", () => {
    expect(Object.values(features).every((on) => !on)).toBe(true);
  });

  it("encodes course codes in paths", () => {
    expect(routes.community("CS/212 A")).toBe("/c/CS%2F212%20A");
  });

  it("protects workspace and admin paths only", () => {
    for (const path of [
      "/home",
      "/my-courses",
      "/c",
      "/c/CS-212/ask",
      "/admin/communities",
      "/search",
    ]) {
      expect(isProtectedPath(path), path).toBe(true);
    }
    for (const path of ["/", "/login", "/legal/terms", "/careers", "/dev/components"]) {
      expect(isProtectedPath(path), path).toBe(false);
    }
  });

  it("only returns to paths on this site", () => {
    expect(safeNext("/c/CS-212?tab=qa")).toBe("/c/CS-212?tab=qa");
    for (const bad of ["https://evil.test", "//evil.test", "/\\evil.test", "/a\nb", "", null]) {
      expect(safeNext(bad)).toBe("/home");
    }
  });
});
