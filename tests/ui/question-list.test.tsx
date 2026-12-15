import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw/http";
import { describe, expect, it, vi } from "vitest";

import { CommunityShell } from "@/features/communities/components/CommunityShell";
import { QuestionList } from "@/features/qa/components/QuestionList";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const nav = vi.hoisted(() => ({ replace: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace }),
  usePathname: () => "/c/CS-212",
  useSearchParams: () => new URLSearchParams(nav.search),
}));

const server = serveMockApi();

const show = (code = "CS-212") =>
  render(
    <CommunityShell code={code}>
      <QuestionList />
    </CommunityShell>,
    { wrapper: appWrapper() },
  );

describe("question list", () => {
  it("shows each question with its answers and state", async () => {
    nav.search = "";
    const { container } = show();
    expect(
      await screen.findByRole("link", { name: "How do virtual functions work?" }),
    ).toHaveAttribute("href", "/c/CS-212/q/00000000-0000-4000-8000-000200000001");
    expect(screen.getByText("2 answers")).toBeInTheDocument();
    expect(screen.getByText("Accepted answer")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    expect(screen.getByText("3 questions")).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("filters to unanswered questions and sorts through the address", async () => {
    nav.search = "unanswered=1";
    show();
    expect(await screen.findByText("Abstract class or interface?")).toBeInTheDocument();
    expect(screen.queryByText("How do virtual functions work?")).not.toBeInTheDocument();

    const user = userEvent.setup();
    await user.selectOptions(screen.getByLabelText("Sort by"), "votes");
    expect(nav.replace).toHaveBeenCalledWith("/c/CS-212?unanswered=1&sort=votes", {
      scroll: false,
    });
  });

  it("invites a member to ask when there are none", async () => {
    server.use(
      http.get("*/api/v1/communities/:id/questions", () =>
        HttpResponse.json({ success: true, data: [], meta: { page: 1, limit: 20, total: 0 } }),
      ),
    );
    nav.search = "";
    show();
    expect(await screen.findByText("No questions yet")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Ask a question" })).toHaveLength(2);
  });

  it("offers a retry when loading fails", async () => {
    window.history.replaceState(null, "", "/?mock=error");
    nav.search = "";
    show();
    expect(await screen.findByText("Could not load this")).toBeInTheDocument();
  });
});
