import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Gallery } from "@/app/dev/components/Gallery";
import ComponentsPage from "@/app/dev/components/page";

import { axe } from "../axe";

describe("component gallery", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    document.documentElement.classList.remove("dark");
  });

  it("renders without accessibility violations", async () => {
    const { container } = render(<Gallery />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Component gallery");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("toggles the dark theme from the keyboard", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const toggle = screen.getByRole("button", { name: "Dark theme" });
    toggle.focus();
    await user.keyboard("{Enter}");
    expect(document.documentElement).toHaveClass("dark");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
  });

  it("is not found in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    // CI sets the flag for the whole job, so the test must not inherit it.
    vi.stubEnv("ENABLE_DEV_GALLERY", "");
    expect(() => ComponentsPage()).toThrow(/NEXT_HTTP_ERROR_FALLBACK;404/);
  });

  it("is served in production when the flag is set", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("ENABLE_DEV_GALLERY", "1");
    expect(() => ComponentsPage()).not.toThrow();
  });
});
