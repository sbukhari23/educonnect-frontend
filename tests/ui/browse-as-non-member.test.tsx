import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { FileDropzone } from "@/components/ui/FileDropzone";
import { CommunityCard } from "@/features/communities/components/CommunityCard";
import type { CommunitySummary } from "@/lib/api/types";

import { appWrapper } from "../query";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const course: CommunitySummary = {
  id: "c1",
  code: "CS-220",
  name: "Database Systems",
  description: null,
  status: "active",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
  memberCount: 3,
  isMember: false,
};

describe("browsing without membership", () => {
  it("offers a course to open as well as to join", () => {
    render(<CommunityCard community={course} />, { wrapper: appWrapper() });
    expect(screen.getByRole("link", { name: "Open CS-220" })).toHaveAttribute("href", "/c/CS-220");
    expect(screen.getByRole("button", { name: "Join CS-220" })).toBeInTheDocument();
  });
});

describe("upload progress", () => {
  const show = (progress: number) =>
    render(<FileDropzone label="File" file={null} onFileChange={() => {}} progress={progress} />);

  it("shows the percentage while sending", () => {
    show(40);
    expect(screen.getByRole("progressbar", { name: "Uploading" })).toHaveAttribute(
      "aria-valuenow",
      "40",
    );
  });

  it("says it is saving once everything is sent, without a percentage", () => {
    show(100);
    expect(screen.getByRole("progressbar", { name: /^Saving the file/ })).not.toHaveAttribute(
      "aria-valuenow",
    );
    expect(screen.queryByText("100%")).not.toBeInTheDocument();
  });
});
