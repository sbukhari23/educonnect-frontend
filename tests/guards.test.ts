// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getSession, requireAdmin, requireUser } from "@/lib/auth/session";
import { proxy } from "@/proxy";

const jar = { cookie: "" };
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ cookie: jar.cookie }),
  cookies: async () => ({
    get: (name: string) => {
      const value = new RegExp(`${name.replace(".", "\\.")}=([^;]*)`).exec(jar.cookie)?.[1];
      return value ? { name, value } : undefined;
    },
  }),
}));

const signIn = (token: string) => {
  jar.cookie = `better-auth.session_token=${token}`;
};
const request = (path: string, cookie?: string) =>
  new NextRequest(`http://localhost:3000${path}`, cookie ? { headers: { cookie } } : undefined);

afterEach(() => {
  jar.cookie = "";
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("proxy", () => {
  it("sends visitors without a cookie to log in and remembers the page", () => {
    const location = proxy(request("/c/CS-212?tab=qa")).headers.get("location")!;
    expect(new URL(location).pathname).toBe("/login");
    expect(new URL(location).searchParams.get("next")).toBe("/c/CS-212?tab=qa");
  });

  it.each(["better-auth.session_token=x", "__Secure-better-auth.session_token=x"])(
    "lets %s through",
    (cookie) => {
      expect(proxy(request("/home", cookie)).headers.get("location")).toBeNull();
    },
  );

  it("leaves public pages alone", () => {
    expect(proxy(request("/login")).headers.get("location")).toBeNull();
  });
});

describe("server guards (mock mode)", () => {
  it("lets a student into the workspace but not the admin area", async () => {
    // next.config sets this for the app (experimental.authInterrupts).
    vi.stubEnv("__NEXT_EXPERIMENTAL_AUTH_INTERRUPTS", "true");
    vi.stubEnv("NEXT_PUBLIC_API_MOCK", "1");
    signIn("mock-student");
    await expect(requireUser()).resolves.toMatchObject({ role: "student" });
    await expect(requireAdmin()).rejects.toMatchObject({
      digest: expect.stringContaining("403"),
    });
    signIn("mock-admin");
    await expect(requireAdmin()).resolves.toMatchObject({ role: "admin" });
  });

  it("redirects suspended and signed-out visitors", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_MOCK", "1");
    signIn("mock-suspended");
    await expect(requireUser()).rejects.toMatchObject({
      digest: expect.stringContaining("/suspended"),
    });
    signIn("unknown");
    await expect(requireUser()).rejects.toMatchObject({
      digest: expect.stringContaining("/login"),
    });
  });
});

describe("server guards (backend)", () => {
  const user = { id: "1", name: "A", email: "a@university.edu", role: "student", status: "active" };

  function backend(status: number, body: unknown) {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));
    vi.stubGlobal("fetch", fetch);
    signIn("token");
    return fetch;
  }

  it("forwards the cookie to get-session", async () => {
    const fetch = backend(200, { session: {}, user });
    await expect(getSession()).resolves.toEqual(user);
    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1/auth/get-session",
      expect.objectContaining({ headers: { cookie: jar.cookie }, cache: "no-store" }),
    );
  });

  it.each([
    [200, null, null],
    [401, {}, null],
    [403, {}, "suspended"],
    [200, { user: { ...user, status: "suspended" } }, "suspended"],
  ])("maps %i %j to %j", async (status, body, expected) => {
    backend(status, body);
    await expect(getSession()).resolves.toEqual(expected);
  });

  it("throws when the backend fails, instead of logging the user out", async () => {
    backend(503, {});
    await expect(getSession()).rejects.toThrow("503");
  });

  it("does not call the backend without a session cookie", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    await expect(getSession()).resolves.toBeNull();
    expect(fetch).not.toHaveBeenCalled();
  });
});
