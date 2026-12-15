import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw/http";
import { describe, expect, it, vi } from "vitest";

import { UploadResource } from "@/features/resources/components/UploadResource";
import { draftKey } from "@/lib/drafts";
import { communityId } from "@/mocks/data/db";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

const server = serveMockApi();
const show = (code = "CS-212") => render(<UploadResource code={code} />, { wrapper: appWrapper() });
const pdf = () => new File(["pdf"], "notes.pdf", { type: "application/pdf" });

async function toFileStep(user: ReturnType<typeof userEvent.setup>) {
  await user.type(await screen.findByLabelText(/^Title/), "Week 4 notes");
  await user.click(screen.getByRole("button", { name: "Continue" }));
  await screen.findByText("Step 2 of 2: File");
}

describe("upload a resource", () => {
  it("checks the details, then publishes the file and opens the resource", async () => {
    localStorage.clear();
    const user = userEvent.setup();
    const { container } = show();
    await screen.findByText("Step 1 of 2: Details");
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByText("Use at least 5 characters.")).toBeInTheDocument();
    await toFileStep(user);
    expect(await axe(container)).toHaveNoViolations();

    expect(screen.getByRole("button", { name: "Publish resource" })).toBeDisabled();
    await user.upload(container.querySelector("input[type=file]")!, pdf());
    await user.click(screen.getByRole("button", { name: "Publish resource" }));
    await waitFor(() => expect(router.push).toHaveBeenCalled());
    expect(router.push.mock.calls[0]![0]).toMatch(/^\/c\/CS-212\/resources\//);
    expect(localStorage.getItem(draftKey("resource", communityId(1)))).toBeNull();
  });

  it("refuses a file of the wrong type", async () => {
    // The input's own accept filter would drop the file before the screen sees it.
    const user = userEvent.setup({ applyAccept: false });
    const { container } = show();
    await toFileStep(user);
    await user.upload(
      container.querySelector("input[type=file]")!,
      new File(["x"], "run.exe", { type: "application/x-msdownload" }),
    );
    expect(await screen.findByText(/This file type is not supported/)).toBeInTheDocument();
  });

  it("keeps the details when the upload fails, and retries", async () => {
    const user = userEvent.setup();
    const { container } = show();
    await toFileStep(user);
    server.use(
      http.post(
        "*/api/v1/resources/:id/file",
        () =>
          HttpResponse.json(
            { success: false, error: { code: "SERVICE_UNAVAILABLE", message: "down" } },
            { status: 503 },
          ),
        { once: true },
      ),
    );
    await user.upload(container.querySelector("input[type=file]")!, pdf());
    await user.click(screen.getByRole("button", { name: "Publish resource" }));
    expect(await screen.findByText("Upload failed. Your details are saved. Retry.")).toBeVisible();
    expect(screen.getByText(/Week 4 notes/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Retry upload" }));
    await waitFor(() => expect(router.push).toHaveBeenCalled());
  });

  it("asks a non-member to join first", async () => {
    show("CS-220");
    expect(await screen.findByText("Join CS-220 to upload")).toBeInTheDocument();
  });
});
