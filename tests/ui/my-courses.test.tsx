import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { MyCourses } from "@/features/communities/components/MyCourses";
import { canGoBack, recordVisit, resetHistory } from "@/lib/history";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const nav = vi.hoisted(() => ({ replace: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace }),
  usePathname: () => "/my-courses",
  useSearchParams: () => new URLSearchParams(nav.search),
}));

serveMockApi();

describe("my courses", () => {
  it("lists joined courses and filters through the address", async () => {
    const user = userEvent.setup();
    const { container } = render(<MyCourses />, { wrapper: appWrapper() });
    expect(
      await screen.findByRole("link", { name: "Object Oriented Programming" }),
    ).toHaveAttribute("href", "/c/CS-212");
    expect(await axe(container)).toHaveNoViolations();
    await user.click(screen.getByRole("button", { name: "Archived" }));
    expect(nav.replace).toHaveBeenCalledWith("/my-courses?status=archived", { scroll: false });
  });

  it("says when a filter has no courses", async () => {
    nav.search = "status=archived";
    render(<MyCourses />, { wrapper: appWrapper() });
    expect(await screen.findByText("No archived courses")).toBeInTheDocument();
  });
});

describe("back history", () => {
  it("goes back only within the app and never to a submitted form", () => {
    resetHistory();
    recordVisit("/c/CS-212/ask");
    expect(canGoBack()).toBe(false);
    recordVisit("/c/CS-212/q/1");
    expect(canGoBack()).toBe(false);
    recordVisit("/search");
    expect(canGoBack()).toBe(true);
    recordVisit("/c/CS-212/q/1");
    expect(canGoBack()).toBe(false);
  });
});
