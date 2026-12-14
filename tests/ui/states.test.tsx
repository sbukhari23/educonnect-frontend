import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import NotFound from "@/app/not-found";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { OfflineBanner } from "@/components/layout/OfflineBanner";
import { ServerStatus, WAKING_MESSAGE } from "@/components/layout/ServerStatus";

import { axe } from "../axe";

const refresh = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("app states", () => {
  it("has accessible error, loading and not-found states", async () => {
    const { container } = render(
      <>
        <ErrorState reset={() => {}} />
        <LoadingState />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
    const notFound = render(<NotFound />);
    expect(await axe(notFound.container)).toHaveNoViolations();
  });

  it("retries by asking the server again", async () => {
    const user = userEvent.setup();
    const reset = vi.fn();
    render(<ErrorState reset={reset} />);
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(refresh).toHaveBeenCalled();
    expect(reset).toHaveBeenCalled();
  });

  it("explains a slow load after a few seconds", () => {
    vi.useFakeTimers();
    render(<LoadingState />);
    expect(screen.queryByText(WAKING_MESSAGE)).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText(WAKING_MESSAGE)).toBeInTheDocument();
  });

  it("says the server is starting, then stays quiet once it answers", async () => {
    vi.useFakeTimers();
    let answer!: (response: Response) => void;
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise<Response>((resolve) => (answer = resolve))),
    );
    render(<ServerStatus />);
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText(WAKING_MESSAGE)).toBeInTheDocument();
    await act(async () => answer(new Response("{}", { status: 200 })));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("offers a retry when the server cannot be reached", async () => {
    const fetch = vi.fn().mockRejectedValue(new TypeError("failed"));
    vi.stubGlobal("fetch", fetch);
    const user = userEvent.setup();
    render(<ServerStatus />);
    await user.click(await screen.findByRole("button", { name: "Retry" }));
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("does not call the server in mock mode", () => {
    vi.stubEnv("NEXT_PUBLIC_API_MOCK", "1");
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    render(<ServerStatus />);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("shows the offline banner only while offline", () => {
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
    render(<OfflineBanner />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    online.mockReturnValue(false);
    act(() => void window.dispatchEvent(new Event("offline")));
    expect(screen.getByRole("status")).toHaveTextContent("You are offline");
  });
});
