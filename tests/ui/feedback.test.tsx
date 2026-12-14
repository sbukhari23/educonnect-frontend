import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { FeedbackDemo } from "@/app/dev/components/demos/Feedback";
import { AiLabel } from "@/components/ui/AiLabel";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { StatusChip } from "@/components/ui/StatusChip";

import { axe } from "../axe";

describe("feedback components", () => {
  it("renders without accessibility violations", async () => {
    const { container } = render(<FeedbackDemo />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("announces errors as alerts and names the tone in text", () => {
    render(<InlineAlert tone="danger">Could not save.</InlineAlert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Error: Could not save.");
  });

  it("pairs every status and AI label with words", () => {
    render(
      <>
        <StatusChip status="held" />
        <AiLabel kind="keyword" />
      </>,
    );
    expect(screen.getByText("Held for review")).toBeInTheDocument();
    expect(screen.getByText("Keyword results")).toBeInTheDocument();
  });

  it("shows a toast and dismisses it from the keyboard", async () => {
    const user = userEvent.setup();
    render(<FeedbackDemo />);
    await user.click(screen.getByRole("button", { name: "Show error toast" }));
    const dismiss = screen.getByRole("button", { name: "Dismiss" });
    dismiss.focus();
    await user.keyboard("{Enter}");
    expect(screen.queryByRole("button", { name: "Dismiss" })).not.toBeInTheDocument();
  });
});
