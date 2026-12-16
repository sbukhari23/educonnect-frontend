import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AdminCommunities } from "@/features/admin/components/AdminCommunities";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const nav = vi.hoisted(() => ({ replace: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace }),
  usePathname: () => "/admin/communities",
  useSearchParams: () => new URLSearchParams(nav.search),
}));

serveMockApi("admin");

const show = () => render(<AdminCommunities />, { wrapper: appWrapper() });

vi.mock("@/lib/features", () => ({ features: { unarchive: true } }));

describe("admin courses", () => {
  it("lists every course with its status", async () => {
    const { container } = show();
    expect(await screen.findByText("CS-110 · Programming Fundamentals")).toBeInTheDocument();
    const archived = screen.getByText("CS-110 · Programming Fundamentals").closest("li")!;
    expect(within(archived).getByText("Archived")).toBeInTheDocument();
    const active = screen.getByText("CS-212 · Object Oriented Programming").closest("li")!;
    expect(within(active).getByText("Active")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Archive CS-110" })).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("creates a course and reports a code that is taken", async () => {
    const user = userEvent.setup();
    show();
    await screen.findByText("CS-110 · Programming Fundamentals");
    await user.click(screen.getByRole("button", { name: "New course" }));
    const dialog = await screen.findByRole("dialog");

    await user.click(within(dialog).getByRole("button", { name: "Create course" }));
    expect(await within(dialog).findAllByText("Use at least 2 characters.")).toHaveLength(2);

    await user.type(within(dialog).getByLabelText(/Course code/), "cs-212");
    await user.type(within(dialog).getByLabelText(/Course name/), "Duplicate");
    await user.click(within(dialog).getByRole("button", { name: "Create course" }));
    expect(await within(dialog).findByText("Another course already uses this code.")).toBeVisible();

    await user.clear(within(dialog).getByLabelText(/Course code/));
    await user.type(within(dialog).getByLabelText(/Course code/), "se-300");
    await user.click(within(dialog).getByRole("button", { name: "Create course" }));
    expect(await screen.findByText("Created SE-300")).toBeInTheDocument();
    expect(await screen.findByText("SE-300 · Duplicate")).toBeInTheDocument();
  });

  it("edits a course", async () => {
    const user = userEvent.setup();
    show();
    await user.click(await screen.findByRole("button", { name: "Edit CS-250" }));
    const dialog = await screen.findByRole("dialog");
    const name = within(dialog).getByLabelText(/Course name/);
    await user.clear(name);
    await user.type(name, "Algorithms");
    await user.click(within(dialog).getByRole("button", { name: "Save changes" }));
    expect(await screen.findByText("CS-250 · Algorithms")).toBeInTheDocument();
  });

  it("archives after confirming", async () => {
    const user = userEvent.setup();
    show();
    await user.click(await screen.findByRole("button", { name: "Archive CS-220" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(within(dialog).getByText("Archive CS-220?")).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Archive" }));
    expect(await screen.findByText("Archived CS-220")).toBeInTheDocument();
  });

  it("unarchives after confirming", async () => {
    const user = userEvent.setup();
    show();
    await user.click(await screen.findByRole("button", { name: "Unarchive CS-110" }));
    const dialog = await screen.findByRole("alertdialog");
    await user.click(within(dialog).getByRole("button", { name: "Unarchive" }));
    expect(await screen.findByText("Unarchived CS-110")).toBeInTheDocument();
  });

  it("explains an empty result", async () => {
    window.history.replaceState(null, "", "/?mock=empty");
    nav.search = "q=zzz";
    show();
    expect(await screen.findByText("No courses match")).toBeInTheDocument();
    nav.search = "";
  });
});
