import { act, render, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { RENEW_AFTER_MS, SessionWatcher } from "@/components/layout/SessionWatcher";
import { notifyUnauthorized } from "@/lib/api/client";
import { keys } from "@/lib/api/keys";
import { makeQueryClient } from "@/lib/api/query-client";
import { useCurrentUser } from "@/lib/auth/useCurrentUser";

import { queryWrapper } from "../query";

// Better Auth's client is a proxy that cannot be spied on, so the library is faked.
const getSession = vi.hoisted(() => vi.fn());
vi.mock("better-auth/react", () => ({ createAuthClient: () => ({ getSession }) }));

const router = { replace: vi.fn() };
let pathname = "/c/CS-212";
vi.mock("next/navigation", () => ({ usePathname: () => pathname, useRouter: () => router }));

const user = { id: "1", name: "A", email: "a@university.edu", role: "student", status: "active" };
const answer = (data: unknown, error: unknown = null) =>
  getSession.mockResolvedValue({ data, error });

beforeEach(() => {
  pathname = "/c/CS-212";
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  router.replace.mockClear();
  getSession.mockReset();
});

describe("useCurrentUser", () => {
  it.each([
    [{ session: {}, user }, null, user],
    [null, null, null],
    [null, { status: 401 }, null],
  ])("maps %j %j", async (data, error, expected) => {
    answer(data, error);
    const { result } = renderHook(useCurrentUser, { wrapper: queryWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(expected);
  });

  it("is an error, not a sign-out, when the server fails", async () => {
    answer(null, { status: 503 });
    const { result } = renderHook(useCurrentUser, { wrapper: queryWrapper() });
    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});

describe("session watcher", () => {
  it("clears cached data and returns to log in on a 401", () => {
    const client = makeQueryClient();
    client.setQueryData(keys.session, user);
    render(<SessionWatcher />, { wrapper: queryWrapper(client) });
    notifyUnauthorized();
    notifyUnauthorized();
    expect(client.getQueryData(keys.session)).toBeUndefined();
    expect(router.replace).toHaveBeenCalledExactlyOnceWith(
      "/login?reason=expired&next=%2Fc%2FCS-212",
    );
  });

  it("renews only on activity, and no more often than the interval", async () => {
    vi.useFakeTimers();
    answer(null);
    render(<SessionWatcher />, { wrapper: queryWrapper() });
    act(() => vi.advanceTimersByTime(RENEW_AFTER_MS * 3));
    expect(getSession).not.toHaveBeenCalled();
    await act(async () => {
      window.dispatchEvent(new Event("keydown"));
      window.dispatchEvent(new Event("pointerdown"));
    });
    expect(getSession).toHaveBeenCalledTimes(1);
    // The answer was "no session", so the user is sent to log in.
    expect(router.replace).toHaveBeenCalledOnce();
  });

  it("does nothing on public pages", () => {
    pathname = "/login";
    render(<SessionWatcher />, { wrapper: queryWrapper() });
    notifyUnauthorized();
    expect(router.replace).not.toHaveBeenCalled();
  });
});
