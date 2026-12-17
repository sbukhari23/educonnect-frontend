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

  it("links an address typed without https", () => {
    render(<Markdown>{"Try chatgpt.com, or Docs.python.org/3/library."}</Markdown>);
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([
      "https://chatgpt.com",
      "https://Docs.python.org/3/library",
    ]);
  });

  it("leaves file names, emails and code as text", () => {
    render(
      <Markdown>{"main.py README.md node.js ASP.NET a@university.edu `chatgpt.com`"}</Markdown>,
    );
    const links = screen.queryAllByRole("link").map((a) => a.getAttribute("href"));
    // The email stays the mail link it already was.
    expect(links).toEqual(["mailto:a@university.edu"]);
  });

  it("does not link a script address", () => {
    render(<Markdown>{"[run](javascript:alert(1))"}</Markdown>);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
