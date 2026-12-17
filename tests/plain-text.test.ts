import { describe, expect, it } from "vitest";

import { toPlainText } from "@/lib/plain-text";

describe("toPlainText", () => {
  it("removes Markdown marks", () => {
    expect(toPlainText("## Note\n\nThe **actual** _object_ runs. See [docs](https://x.dev).")).toBe(
      "Note The actual object runs. See docs.",
    );
  });

  it("keeps brackets and identifiers in code", () => {
    expect(toPlainText("```cpp\nvirtual void draw_all();\n```")).toBe("virtual void draw_all();");
  });
});
