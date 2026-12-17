import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ResourceDetail } from "@/features/resources/components/ResourceDetail";
import { api } from "@/lib/api/client";
import { goTo } from "@/lib/navigate";
import { communityId, resourceId } from "@/mocks/data/db";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const router = vi.hoisted(() => ({ replace: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/lib/navigate", () => ({ goTo: vi.fn() }));

serveMockApi();
const show = (n: number) =>
  render(<ResourceDetail code="CS-212" id={resourceId(n)} />, { wrapper: appWrapper() });

describe("resource detail", () => {
  it("previews a PDF and downloads with a fresh link", async () => {
    const user = userEvent.setup();
    const { container } = show(2);
    expect(await screen.findByRole("heading", { name: "Past paper 2025" })).toBeVisible();
    expect(await screen.findByTitle("Preview of Past paper 2025")).toHaveAttribute(
      "src",
      "/mock/sample.pdf",
    );
    expect(screen.getByText("PDF, 1.1 MB")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Edit details" })).not.toBeInTheDocument();
    // jsdom cannot inspect the PDF frame, so axe skips frames here.
    expect(await axe(container, { iframes: false })).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: /^Download/ }));
    await waitFor(() => expect(goTo).toHaveBeenCalledWith("/mock/sample.pdf"));
  });

  it("shows other types as a download only", async () => {
    show(1);
    expect(await screen.findByRole("heading", { name: "Week 3 lecture slides" })).toBeVisible();
    expect(screen.queryByTitle(/Preview of/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Download/ })).toBeInTheDocument();
  });

  it("previews an image and lets the owner edit and delete", async () => {
    const user = userEvent.setup();
    show(3);
    expect(await screen.findByRole("img", { name: "Inheritance diagram" })).toHaveAttribute(
      "src",
      "/mock/sample.png",
    );
    await user.click(screen.getByRole("button", { name: "Edit details" }));
    const title = screen.getByLabelText(/^Title/);
    await user.clear(title);
    await user.type(title, "Class hierarchy");
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByRole("heading", { name: "Class hierarchy" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Delete" }));
    await user.click(
      within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Delete" }),
    );
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/c/CS-212/resources"));
  });

  it("lets the owner retry an unfinished upload", async () => {
    const created = await (async () => {
      const { setMockSession } = await import("@/lib/auth/mock");
      setMockSession("student");
      return api.post<{ id: string }>(`/communities/${communityId(1)}/resources`, {
        body: { title: "Half done" },
      });
    })();
    render(<ResourceDetail code="CS-212" id={created.id} />, { wrapper: appWrapper() });
    expect(await screen.findByText("This upload was not finished")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Download/ })).not.toBeInTheDocument();

    const user = userEvent.setup();
    await user.upload(
      document.querySelector<HTMLInputElement>("input[type=file]")!,
      new File(["pdf"], "notes.pdf", { type: "application/pdf" }),
    );
    await user.click(screen.getByRole("button", { name: "Publish resource" }));
    expect(await screen.findByRole("button", { name: /^Download/ })).toBeInTheDocument();
    expect(screen.queryByText("This upload was not finished")).not.toBeInTheDocument();
  });

  it("says when the resource does not exist", async () => {
    render(<ResourceDetail code="CS-212" id="missing" />, { wrapper: appWrapper() });
    expect(await screen.findByText("Not found")).toBeInTheDocument();
  });
});
