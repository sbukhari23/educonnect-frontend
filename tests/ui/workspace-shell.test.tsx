import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { visibleItems } from "@/components/layout/navigation";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
import { features } from "@/lib/features";

import { axe } from "../axe";
import { queryWrapper } from "../query";

const router = { replace: vi.fn(), refresh: vi.fn(), push: vi.fn(), prefetch: vi.fn() };
vi.mock("next/navigation", () => ({
  usePathname: () => "/c/CS-212",
  useRouter: () => router,
}));

const courses = [{ code: "CS-212", name: "Object Oriented Programming" }];

function setup(role: "student" | "admin" = "student") {
  return render(
    <WorkspaceShell user={{ name: "Ayesha Khan", role }} courses={courses}>
      <h1>Page</h1>
    </WorkspaceShell>,
    { wrapper: queryWrapper() },
  );
}

const sidebar = () => screen.getByRole("navigation", { name: "Main" });

describe("workspace shell", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("has no accessibility violations", async () => {
    const { container } = setup();
    expect(await axe(container)).toHaveNoViolations();
    expect(screen.getByRole("search")).toBeInTheDocument();
  });

  it("hides features that are off and shows Admin to admins only", () => {
    setup();
    for (const name of [/Study groups/, /Mentors/, /Messages/, /Notifications/, /Admin/]) {
      expect(screen.queryByRole("link", { name })).not.toBeInTheDocument();
    }
    expect(visibleItems("admin").map((i) => i.label)).toEqual(["Admin"]);
    expect(visibleItems("student", { ...features, groups: true }).map((i) => i.label)).toEqual([
      "Study groups",
    ]);
  });

  it("marks the current course and collapses the list", async () => {
    const user = userEvent.setup();
    setup();
    const nav = within(sidebar());
    expect(nav.getByRole("link", { name: /CS-212/ })).toHaveAttribute("aria-current", "page");
    const toggle = nav.getByRole("button", { name: "Show course list" });
    expect(nav.getByRole("link", { name: "My courses" })).toHaveAttribute("href", "/my-courses");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(nav.queryByRole("link", { name: /CS-212/ })).not.toBeInTheDocument();
  });

  it("opens the phone menu", async () => {
    const user = userEvent.setup();
    setup("admin");
    await user.click(screen.getByRole("button", { name: "Menu" }));
    const dialog = screen.getByRole("dialog", { name: "Menu" });
    expect(within(dialog).getByRole("link", { name: "Admin" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "Log out" })).toBeInTheDocument();
  });

  it("shows name and role, then logs out", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_MOCK", "1");
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole("button", { name: "Account menu for Ayesha Khan" }));
    expect(screen.getByRole("menu")).toHaveTextContent("Ayesha KhanStudent");
    await user.click(screen.getByRole("menuitem", { name: "Log out" }));
    expect(router.replace).toHaveBeenCalledWith("/login");
  });
});
