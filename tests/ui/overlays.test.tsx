import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { OverlaysDemo } from "@/app/dev/components/demos/Overlays";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

import { axe } from "../axe";

describe("overlays and navigation", () => {
  it("renders without accessibility violations", async () => {
    const { container } = render(<OverlaysDemo />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it.each(["Open dialog", "Open sheet"])("%s: Esc closes and focus returns", async (name) => {
    const user = userEvent.setup();
    render(<OverlaysDemo />);
    const trigger = screen.getByRole("button", { name });
    trigger.focus();
    await user.keyboard("{Enter}");
    const dialog = screen.getByRole("dialog");
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    expect(await axe(dialog)).toHaveNoViolations();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });

  it("keeps the confirm dialog open and shows the error when the action fails", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn().mockRejectedValueOnce(new Error("Could not leave. Try again."));
    render(
      <ConfirmDialog
        trigger={<Button>Leave</Button>}
        title="Leave CS-212?"
        description="Your posts will stay visible."
        confirmLabel="Leave community"
        onConfirm={onConfirm}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Leave" }));
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Leave community" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Could not leave. Try again.");
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Leave community" }));
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });

  it("works the menu and tabs from the keyboard", async () => {
    const user = userEvent.setup();
    render(<OverlaysDemo />);
    screen.getByRole("tab", { name: "Q&A" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Resources" })).toHaveAttribute("aria-selected", "true");
    screen.getByRole("button", { name: "More actions" }).focus();
    await user.keyboard("{Enter}");
    await user.keyboard("{ArrowDown}{Enter}");
    expect(screen.getByText("Chosen: Report")).toBeInTheDocument();
  });

  it("opens the popover and pages forward", async () => {
    const user = userEvent.setup();
    render(<OverlaysDemo />);
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Page 2 of 5")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "What is this?" }));
    expect(screen.getByRole("dialog", { name: "About AI summaries" })).toBeInTheDocument();
  });
});
