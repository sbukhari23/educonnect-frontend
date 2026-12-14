import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { DisplayDemo } from "@/app/dev/components/demos/Display";
import { Avatar, initials } from "@/components/ui/Avatar";
import { ProgressBar } from "@/components/ui/ProgressBar";

import { axe } from "../axe";

describe("display components", () => {
  it("renders without accessibility violations", async () => {
    const { container } = render(<DisplayDemo />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("removes a tag from the keyboard", async () => {
    const user = userEvent.setup();
    render(<DisplayDemo />);
    screen.getByRole("button", { name: "Remove c++" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.queryByRole("button", { name: "Remove c++" })).not.toBeInTheDocument();
  });

  it("names the avatar and says when the person is online", () => {
    render(<Avatar name="Hira Malik" online />);
    expect(screen.getByRole("img", { name: "Hira Malik (online)" })).toHaveTextContent("HM");
    expect(initials("cher")).toBe("C");
  });

  it("clamps progress and exposes its value", () => {
    render(<ProgressBar label="Upload" value={140} />);
    expect(screen.getByRole("progressbar", { name: "Upload" })).toHaveAttribute(
      "aria-valuenow",
      "100",
    );
  });
});
