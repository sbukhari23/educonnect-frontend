import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AskQuestion } from "@/features/qa/components/AskQuestion";
import { draftKey } from "@/lib/drafts";
import { communityId } from "@/mocks/data/db";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const nav = vi.hoisted(() => ({ push: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: nav.push }),
  useSearchParams: () => new URLSearchParams(nav.search),
}));

serveMockApi();

const show = (code = "CS-212") => render(<AskQuestion code={code} />, { wrapper: appWrapper() });
const key = draftKey("question", communityId(1));

describe("ask a question", () => {
  it("posts a question and opens it", async () => {
    nav.search = "";
    localStorage.clear();
    const user = userEvent.setup();
    const { container } = show();
    await user.type(await screen.findByLabelText(/^Title/), "What is a destructor?");
    expect(await axe(container)).toHaveNoViolations();
    await user.type(screen.getByRole("textbox", { name: /^Details/ }), "When does it run?");
    await waitFor(() => expect(localStorage.getItem(key)).toContain("destructor"), {
      timeout: 3000,
    });
    expect(await screen.findByText("Draft saved on this device.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Post question" }));
    await waitFor(() => expect(nav.push).toHaveBeenCalled());
    expect(nav.push.mock.calls[0]![0]).toMatch(/^\/c\/CS-212\/q\//);
    expect(localStorage.getItem(key)).toBeNull();
  });

  it("tells what is wrong before sending", async () => {
    nav.search = "";
    localStorage.clear();
    const user = userEvent.setup();
    show();
    await user.type(await screen.findByLabelText(/^Title/), "Hi");
    await user.click(screen.getByRole("button", { name: "Post question" }));
    expect(await screen.findByText("Use at least 5 characters.")).toBeInTheDocument();
    expect(screen.getByText("Add details so others can help.")).toBeInTheDocument();
  });

  it("restores a draft and fills the title from the address", async () => {
    nav.search = "";
    localStorage.setItem(key, JSON.stringify({ title: "Saved title", body: "Saved body" }));
    show();
    expect(await screen.findByDisplayValue("Saved title")).toBeInTheDocument();
    expect(screen.getByText("We restored the draft you were writing.")).toBeInTheDocument();
  });

  it("uses the title from the address when there is no draft", async () => {
    localStorage.clear();
    nav.search = "title=Why%20does%20it%20crash";
    show();
    expect(await screen.findByDisplayValue("Why does it crash")).toBeInTheDocument();
  });

  it("asks a non-member to join first", async () => {
    nav.search = "";
    show("CS-220");
    expect(await screen.findByText("Join CS-220 to ask a question")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Join CS-220" })).toBeInTheDocument();
  });
});
