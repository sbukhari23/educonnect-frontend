import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AdminShell } from "@/components/layout/AdminShell";

import { axe } from "../axe";
import { queryWrapper } from "../query";

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin/communities",
  useRouter: () => ({ replace: vi.fn(), refresh: vi.fn() }),
}));

describe("admin shell", () => {
  it("is labelled Administrator and links back to the workspace", async () => {
    const { container } = render(
      <AdminShell user={{ name: "Sana Noor", role: "admin" }}>
        <h1>Manage communities</h1>
      </AdminShell>,
      { wrapper: queryWrapper() },
    );
    expect(screen.getByText("Administrator")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to workspace" })).toHaveAttribute(
      "href",
      "/home",
    );
    expect(screen.getByRole("link", { name: "Communities" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("starts with the skip link", async () => {
    const user = userEvent.setup();
    render(<AdminShell user={{ name: "Sana Noor", role: "admin" }}>x</AdminShell>, {
      wrapper: queryWrapper(),
    });
    await user.tab();
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveFocus();
  });
});
