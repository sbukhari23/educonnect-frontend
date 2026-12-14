import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import Home from "@/app/(public)/page";

import { axe } from "./axe";

describe("smoke", () => {
  it("renders the home page without accessibility violations", async () => {
    const { container } = render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Learn together at your university" }),
    ).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("supports user-event", async () => {
    const user = userEvent.setup();
    render(<button>Press</button>);
    await user.tab();
    expect(screen.getByRole("button", { name: "Press" })).toHaveFocus();
  });
});
