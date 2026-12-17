import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { relativeTime } from "@/components/ui/RelativeTime";
import { BrowseCommunities } from "@/features/communities/components/BrowseCommunities";
import { CommunityShell } from "@/features/communities/components/CommunityShell";
import { HomeScreen } from "@/features/home/HomeScreen";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const nav = vi.hoisted(() => ({ replace: vi.fn(), search: "", path: "/c" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace, push: vi.fn(), refresh: vi.fn() }),
  usePathname: () => nav.path,
  useSearchParams: () => new URLSearchParams(nav.search),
}));

serveMockApi();

const show = (ui: React.ReactElement) => render(ui, { wrapper: appWrapper() });

describe("Browse courses", () => {
  it("lists active courses and joins one at once", async () => {
    nav.search = "";
    const user = userEvent.setup();
    const { container } = show(<BrowseCommunities />);
    expect(screen.getByRole("status")).toHaveTextContent("Loading courses");
    expect(await screen.findByText("Database Systems")).toBeInTheDocument();
    expect(screen.queryByText("Programming Fundamentals")).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /^Open/ })).toHaveLength(4);
    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: "Join CS-220" }));
    expect(await screen.findByText("Joined CS-220")).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Join CS-220" })).not.toBeInTheDocument(),
    );
  });

  it("searches after a pause", async () => {
    nav.search = "";
    const user = userEvent.setup();
    show(<BrowseCommunities />);
    await screen.findByText("Calculus");
    await user.type(screen.getByLabelText("Search courses"), "calc");
    await waitFor(() => expect(nav.replace).toHaveBeenCalledWith("/c?q=calc", { scroll: false }));
  });

  it("explains an empty result and an error", async () => {
    nav.search = "q=zzz";
    show(<BrowseCommunities />);
    expect(await screen.findByText("No courses match your search")).toBeInTheDocument();
    window.history.replaceState(null, "", "/?mock=error");
    nav.search = "";
    show(<BrowseCommunities />);
    expect(await screen.findByText("Could not load this")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
  });
});

describe("Community page shell", () => {
  it("shows Ask and Leave to a member", async () => {
    nav.path = "/c/CS-212";
    const user = userEvent.setup();
    const { container } = show(
      <CommunityShell code="CS-212">
        <p>Tab content</p>
      </CommunityShell>,
    );
    expect(
      await screen.findByRole("heading", { name: "Object Oriented Programming" }),
    ).toBeVisible();
    expect(screen.getByRole("link", { name: "Ask a question" })).toHaveAttribute(
      "href",
      "/c/CS-212/ask",
    );
    expect(screen.getByRole("link", { name: "Questions" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Tab content")).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: "Leave community" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(within(dialog).getByText("Leave CS-212?")).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Leave" }));
    expect(await screen.findByRole("button", { name: /^Join/ })).toBeInTheDocument();
    expect(screen.getByText("Join to ask questions and share material.")).toBeInTheDocument();
  });

  it("says when the course does not exist", async () => {
    show(<CommunityShell code="NOPE-1">x</CommunityShell>);
    expect(await screen.findByText("Not found")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Try again" })).not.toBeInTheDocument();
  });
});

describe("Home", () => {
  it("lists my courses, or points to Browse courses", async () => {
    const { container } = show(<HomeScreen firstName="Ayesha" />);
    expect(screen.getByRole("heading", { name: "Hello, Ayesha" })).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Object Oriented Programming" }),
    ).toHaveAttribute("href", "/c/CS-212");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("shows an empty state with a way forward", async () => {
    window.history.replaceState(null, "", "/?mock=empty");
    show(<HomeScreen firstName="Ayesha" />);
    expect(await screen.findByText("You have not joined any courses yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Browse courses" })).toHaveAttribute("href", "/c");
  });
});

describe("relativeTime", () => {
  it("reads naturally", () => {
    const now = Date.UTC(2026, 11, 14, 12);
    expect(relativeTime(new Date(now - 30_000).toISOString(), now)).toBe("just now");
    expect(relativeTime(new Date(now - 3 * 3600_000).toISOString(), now)).toBe("3 hours ago");
    expect(relativeTime(new Date(now - 86_400_000).toISOString(), now)).toBe("yesterday");
  });
});
