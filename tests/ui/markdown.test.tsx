import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Markdown } from "@/components/ui/Markdown";

describe("Markdown links", () => {
  it("turns a pasted address into a link that opens in a new tab", () => {
    render(
      <Markdown>
        {"See https://example.com/notes and [the slides](https://example.com/s)"}
      </Markdown>,
    );
    const links = screen.getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "https://example.com/notes",
      "https://example.com/s",
    ]);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "nofollow noopener noreferrer");
    }
  });

  it("does not link a script address", () => {
    render(<Markdown>{"[run](javascript:alert(1))"}</Markdown>);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
