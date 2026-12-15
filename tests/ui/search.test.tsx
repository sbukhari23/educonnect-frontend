import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SearchPage } from "@/features/search/components/SearchPage";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const nav = vi.hoisted(() => ({ replace: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace }),
  usePathname: () => "/search",
  useSearchParams: () => new URLSearchParams(nav.search),
}));

serveMockApi();
const show = () => render(<SearchPage />, { wrapper: appWrapper() });

describe("search", () => {
  it("asks for a query first", () => {
    nav.search = "";
    show();
    expect(
      screen.getByText("Search questions and answers", { selector: "h2" }),
    ).toBeInTheDocument();
  });

  it("lists questions, answers and resources, labelled as AI-ranked", async () => {
    nav.search = "q=virtual";
    const { container } = show();
    // The question and the two answers all carry the question's title.
    expect(
      await screen.findAllByRole("link", { name: "How do virtual functions work?" }),
    ).toHaveLength(3);
    expect(screen.getByText("AI-ranked")).toBeInTheDocument();
    expect(
      screen.getAllByRole("listitem").filter((li) => li.textContent?.startsWith("Answer")),
    ).toHaveLength(2);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("links an answer to its place in the thread", async () => {
    nav.search = "q=vtable&type=answer";
    show();
    const link = await screen.findByRole("link", { name: "How do virtual functions work?" });
    expect(link.getAttribute("href")).toMatch(/^\/c\/CS-212\/q\/.+#answer-/);
  });

  it("finds resources by title", async () => {
    nav.search = "q=past paper";
    show();
    expect(await screen.findByRole("link", { name: "Past paper 2025" })).toHaveAttribute(
      "href",
      "/c/CS-212/resources/00000000-0000-4000-8000-000500000002",
    );
  });

  it.each([
    [
      "quota",
      "You have reached your daily limit of 50 AI-assisted requests. Showing keyword search results instead.",
    ],
    [
      "fallback",
      "Semantic search is temporarily unavailable. Showing keyword search results instead.",
    ],
  ])("says why results are keyword-based (%s)", async (state, message) => {
    window.history.replaceState(null, "", `/?mock=${state}`);
    nav.search = "q=virtual";
    show();
    expect(await screen.findByText(message)).toBeInTheDocument();
    expect(screen.getByText("Keyword results")).toBeInTheDocument();
  });

  it("offers to ask the question when nothing matches", async () => {
    nav.search = "q=zzzz";
    const user = userEvent.setup();
    show();
    expect(await screen.findByText("No results for “zzzz”")).toBeInTheDocument();
    expect(await screen.findByRole("link", { name: "Ask in CS-212" })).toHaveAttribute(
      "href",
      "/c/CS-212/ask?title=zzzz",
    );
    await user.selectOptions(screen.getByLabelText("Show"), "answer");
    expect(nav.replace).toHaveBeenCalledWith("/search?q=zzzz&type=answer", { scroll: false });
  });

  it("asks for at least two characters", () => {
    nav.search = "q=a";
    show();
    expect(screen.getByText("Type at least 2 characters.")).toBeInTheDocument();
  });

  it("submits the query through the address", async () => {
    nav.search = "";
    const user = userEvent.setup();
    show();
    await user.type(screen.getByLabelText("Search questions and answers"), "heap{Enter}");
    expect(nav.replace).toHaveBeenCalledWith("/search?q=heap", { scroll: false });
  });
});
