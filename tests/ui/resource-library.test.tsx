import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw/http";
import { describe, expect, it, vi } from "vitest";

import { CommunityShell } from "@/features/communities/components/CommunityShell";
import { ResourceLibrary } from "@/features/resources/components/ResourceLibrary";

import { axe } from "../axe";
import { serveMockApi } from "../mock-api";
import { appWrapper } from "../query";

const nav = vi.hoisted(() => ({ replace: vi.fn(), search: "" }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace }),
  usePathname: () => "/c/CS-212/resources",
  useSearchParams: () => new URLSearchParams(nav.search),
}));

const server = serveMockApi();

const show = () =>
  render(
    <CommunityShell code="CS-212">
      <ResourceLibrary />
    </CommunityShell>,
    { wrapper: appWrapper() },
  );

describe("resource library", () => {
  it("lists published resources with type, size and uploader", async () => {
    nav.search = "";
    const { container } = show();
    expect(await screen.findByRole("link", { name: "Week 3 lecture slides" })).toHaveAttribute(
      "href",
      "/c/CS-212/resources/00000000-0000-4000-8000-000500000001",
    );
    expect(screen.getByText("Slides, 2.4 MB")).toBeInTheDocument();
    expect(screen.getByText("3 resources")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Upload a resource" })).toHaveAttribute(
      "href",
      "/c/CS-212/resources/upload",
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("filters by file type through the address", async () => {
    nav.search = "kind=pdf";
    const user = userEvent.setup();
    show();
    expect(await screen.findByText("Past paper 2025")).toBeInTheDocument();
    expect(screen.queryByText("Week 3 lecture slides")).not.toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("File type"), "image");
    expect(nav.replace).toHaveBeenCalledWith("/c/CS-212/resources?kind=image", { scroll: false });
  });

  it("invites a member to upload when there are none", async () => {
    nav.search = "";
    server.use(
      http.get("*/api/v1/communities/:id/resources", () =>
        HttpResponse.json({ success: true, data: [], meta: { page: 1, limit: 20, total: 0 } }),
      ),
    );
    show();
    expect(await screen.findByText("No resources yet")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Upload a resource" })).toHaveLength(2);
  });
});
