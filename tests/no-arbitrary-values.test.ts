import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const ROOTS = ["app", "components", "features"];
const FILE = /\.(ts|tsx)$/;
// Tailwind arbitrary values: bracket syntax after a utility, e.g. w-[13px], bg-[#fff], [mask:none].
const ARBITRARY = /(?:^|[\s"'`:])(?:[a-z-]+:)*-?[a-z][a-z0-9-]*-\[[^\]\s]+\]/g;
const RAW_HEX = /#[0-9a-fA-F]{3,8}\b/g;

function walk(dir: string): string[] {
  try {
    statSync(dir);
  } catch {
    return [];
  }
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : FILE.test(name) ? [path] : [];
  });
}

describe("design token rules", () => {
  const files = ROOTS.flatMap(walk);

  it("uses no Tailwind arbitrary values in app, components, features", () => {
    const hits = files.flatMap((file) =>
      (readFileSync(file, "utf8").match(ARBITRARY) ?? []).map((m) => `${file}: ${m.trim()}`),
    );
    expect(hits).toEqual([]);
  });

  it("uses no raw hex colours in app, components, features", () => {
    const hits = files.flatMap((file) =>
      (readFileSync(file, "utf8").match(RAW_HEX) ?? []).map((m) => `${file}: ${m}`),
    );
    expect(hits).toEqual([]);
  });
});
