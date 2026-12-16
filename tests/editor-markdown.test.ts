import { describe, expect, it } from "vitest";

import { fromEditorMarkdown, toEditorMarkdown } from "@/lib/editor-markdown";

describe("editor Markdown", () => {
  it("stores typed symbols readably, and keeps tags from being hidden", () => {
    expect(fromEditorMarkdown("a &lt; b &amp;&amp; c &gt; d")).toBe("a < b && c > d");
    expect(fromEditorMarkdown("std::vector&lt;int&gt; v")).toBe("std::vector\\<int> v");
    expect(fromEditorMarkdown("snake\\_case\\_name")).toBe("snake_case_name");
    expect(fromEditorMarkdown("[https://a.com/x\\_y](https://a.com/x_y)")).toBe(
      "https://a.com/x_y",
    );
    expect(fromEditorMarkdown("see[https://a.com](https://a.com)")).toBe(
      "see[https://a.com](https://a.com)",
    );
  });

  it("leaves code exactly as written", () => {
    const code = "```\na &lt; b\n```\n\n`x\\_y`";
    expect(fromEditorMarkdown(code)).toBe(code);
    expect(toEditorMarkdown("`vector<int>`")).toBe("`vector<int>`");
  });

  it("keeps tags and image addresses when a saved post is opened", () => {
    expect(toEditorMarkdown("vector<int> and \\<div>")).toBe("vector&lt;int> and &lt;div>");
    expect(toEditorMarkdown("![pic](https://a.com/p.png)")).toBe("[pic](https://a.com/p.png)");
    expect(toEditorMarkdown("<https://a.com>")).toBe("<https://a.com>");
  });
});
