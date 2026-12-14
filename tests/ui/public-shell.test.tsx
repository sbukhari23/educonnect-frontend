import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { PublicShell } from "@/components/layout/PublicShell";

import { axe } from "../axe";

describe("public shell", () => {
  it("has landmarks, account links and legal links", async () => {
    const { container } = render(
      <PublicShell>
        <h1>Page</h1>
      </PublicShell>,
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
    expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute("href", "/login");
    expect(screen.getByRole("link", { name: "Register" })).toHaveAttribute("href", "/register");
    expect(screen.getByRole("link", { name: "Guidelines" })).toHaveAttribute(
      "href",
      "/legal/guidelines",
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("offers the skip link first", async () => {
    const user = userEvent.setup();
    render(<PublicShell>content</PublicShell>);
    await user.tab();
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveFocus();
  });
});
