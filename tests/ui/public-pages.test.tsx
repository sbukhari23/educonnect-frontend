import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import LandingPage from "@/app/(public)/page";
import SuspendedPage from "@/app/(public)/suspended/page";
import { LegalDocument } from "@/features/legal/LegalDocument";

import { axe } from "../axe";

vi.mock("next/navigation", () => ({ usePathname: () => "/legal/terms" }));

describe("public pages", () => {
  it("landing offers both ways in and claims nothing outside the MVP", async () => {
    const { container } = render(<LandingPage />);
    expect(screen.getByRole("link", { name: "Create account" })).toHaveAttribute(
      "href",
      "/register",
    );
    expect(screen.getByRole("link", { name: "Log in" })).toHaveAttribute("href", "/login");
    expect(container).not.toHaveTextContent(/mentor|study group|session|AI/);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("suspended has no reason box without a reason", async () => {
    const { container } = render(<SuspendedPage />);
    expect(screen.queryByRole("heading", { name: "Reason" })).not.toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it.each(["terms", "privacy", "guidelines"] as const)("legal %s is readable", async (doc) => {
    const { container } = render(<LegalDocument doc={doc} />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("link", { current: "page" })).toHaveAttribute("href", "/legal/terms");
    expect(await axe(container)).toHaveNoViolations();
  });
});
