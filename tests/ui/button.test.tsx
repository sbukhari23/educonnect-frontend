import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Flag } from "lucide-react";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { Link } from "@/components/ui/Link";
import { cn } from "@/lib/cn";

import { axe } from "../axe";

describe("Button, IconButton, Link", () => {
  it("renders without accessibility violations", async () => {
    const { container } = render(
      <main>
        <Button>Post question</Button>
        <Button loading>Saving</Button>
        <IconButton label="Report" icon={Flag} />
        <Link href="/terms">Terms</Link>
      </main>,
    );
    expect(screen.getByRole("button", { name: "Report" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("activates with Enter and Space", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await user.tab();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("keeps focus but ignores clicks and submits while loading", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit" loading onClick={onClick}>
          Saving
        </Button>
      </form>,
    );
    await user.tab();
    const button = screen.getByRole("button", { name: "Saving" });
    expect(button).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("merges the custom radius scale", () => {
    expect(cn("rounded-input", "rounded-full")).toBe("rounded-full");
    expect(cn("rounded-full", "rounded-control")).toBe("rounded-control");
  });

  it("merges the custom type scale with text colours", () => {
    expect(cn("text-body text-content-primary", "text-body-sm")).toBe(
      "text-content-primary text-body-sm",
    );
  });
});
