import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { QuestionThread } from "@/features/qa/components/QuestionThread";
import { setMockSession } from "@/lib/auth/mock";
import { questionId } from "@/mocks/data/db";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const router = vi.hoisted(() => ({ replace: vi.fn(), push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

serveMockApi();

const show = (n: number, code = "CS-212") =>
  render(<QuestionThread code={code} questionId={questionId(n)} />, { wrapper: appWrapper() });

async function choose(user: UserEvent, subject: string, action: string) {
  await user.click(screen.getByRole("button", { name: `More actions for this ${subject}` }));
  await user.click(await screen.findByRole("menuitem", { name: action }));
}

describe("question thread", () => {
  it("shows the question, accepted answer first, and comments", async () => {
    const { container } = show(1);
    expect(
      await screen.findByRole("heading", { name: "How do virtual functions work?" }),
    ).toBeVisible();
    const answers = screen.getAllByRole("listitem").filter((li) => li.id.startsWith("answer-"));
    expect(answers).toHaveLength(2);
    expect(within(answers[0]!).getByText("Accepted answer")).toBeInTheDocument();
    expect(
      within(answers[0]!).getByText("Thanks, the base pointer example helped."),
    ).toBeInTheDocument();
    expect(screen.getByText("2 answers")).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("votes at once, and refuses a vote on your own answer", async () => {
    const user = userEvent.setup();
    show(1);
    await screen.findByText("2 answers");
    const groups = screen.getAllByRole("group", { name: "Vote on this answer" });
    await user.click(within(groups[0]!).getByRole("button", { name: "Upvote" }));
    expect(within(groups[0]!).getByRole("status")).toHaveTextContent("3");
    expect(within(groups[1]!).getByRole("button", { name: "Upvote" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    expect(screen.getByText("You cannot vote on your own answer.")).toBeInTheDocument();
  });

  it("posts an answer and a comment", async () => {
    const user = userEvent.setup();
    localStorage.clear();
    show(1);
    await screen.findByText("2 answers");
    await user.type(screen.getByRole("textbox", { name: /Write your answer/ }), "Use a vtable.");
    await user.click(screen.getByRole("button", { name: "Post answer" }));
    expect(await screen.findByText("3 answers")).toBeInTheDocument();
    expect(await screen.findByText("Answer posted")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Add a comment on this question/ }));
    await user.type(
      screen.getByRole("textbox", { name: /Your comment on this question/ }),
      "Same here",
    );
    await user.click(screen.getByRole("button", { name: "Post comment" }));
    expect(await screen.findByText("Same here")).toBeInTheDocument();
  });

  it("lets the author accept an answer, close the question and delete it", async () => {
    const user = userEvent.setup();
    show(2);
    await screen.findByRole("heading", { name: "Abstract class or interface?" });
    expect(screen.getByText("No answers yet. Be the first to help.")).toBeInTheDocument();
    await user.type(
      screen.getByRole("textbox", { name: /Write your answer/ }),
      "Prefer interfaces.",
    );
    await user.click(screen.getByRole("button", { name: "Post answer" }));
    await user.click(await screen.findByRole("button", { name: "Accept this answer" }));
    expect(await screen.findByText("Accepted answer")).toBeInTheDocument();

    await choose(user, "question", "Close question");
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", {
        name: "Close question",
      }),
    );
    expect(
      await screen.findByText("This question is closed and is not accepting answers."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Post answer" })).not.toBeInTheDocument();

    await choose(user, "question", "Delete");
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Delete" }),
    );
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/c/CS-212"));
  });

  it("edits your own answer and marks it edited", async () => {
    const user = userEvent.setup();
    show(1);
    await screen.findByText("2 answers");
    await choose(user, "answer", "Edit");
    const box = screen.getByRole("textbox", { name: /Edit your answer/ });
    await user.clear(box);
    // jsdom drops keystrokes after a clear, so paste. Real typing is covered in e2e/qa.spec.ts.
    await user.paste("Mark the method virtual.");
    await user.click(screen.getByRole("button", { name: "Save answer" }));
    expect(await screen.findByText("Mark the method virtual.")).toBeInTheDocument();
    expect(screen.getByText("Edited")).toBeInTheDocument();
  });

  it("freezes a locked thread", async () => {
    window.history.replaceState(null, "", "/?mock=locked");
    show(1);
    expect(
      await screen.findByText("This thread is locked. Nothing in it can be changed."),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Post answer" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "More actions for this answer" }));
    expect(await screen.findByRole("menuitem", { name: "Delete" })).toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: "Edit" })).not.toBeInTheDocument();
  });

  it("lets an administrator lock and unlock, and asks a non-member to join", async () => {
    setMockSession("admin");
    const user = userEvent.setup();
    show(1);
    expect(await screen.findByText("Join CS-212 to answer")).toBeInTheDocument();
    await choose(user, "question", "Lock thread");
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Lock thread" }),
    );
    await screen.findByText("This thread is locked. Nothing in it can be changed.");
    await user.click(screen.getByRole("button", { name: "More actions for this question" }));
    expect(await screen.findByRole("menuitem", { name: "Unlock thread" })).toBeInTheDocument();
  });

  it("says when the question does not exist", async () => {
    render(<QuestionThread code="CS-212" questionId="missing" />, { wrapper: appWrapper() });
    expect(await screen.findByText("Not found")).toBeInTheDocument();
  });
});
