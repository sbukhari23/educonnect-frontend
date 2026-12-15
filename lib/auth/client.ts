// The only place the browser talks to Better Auth.
import { inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

import { validate } from "@/lib/api/client";
import { ApiError, errorFromResponse } from "@/lib/api/errors";
import { mocksReady } from "@/lib/api/mock-ready";
import { currentUserSchema } from "@/lib/api/schemas";
import type { CurrentUser } from "@/lib/api/types";

import { isMockMode, setMockSession } from "./mock";

export const authClient = createAuthClient({
  // The browser calls its own origin; Next.js forwards /api to the backend.
  baseURL: typeof window === "undefined" ? undefined : window.location.origin,
  basePath: "/api/v1/auth",
  // Looked up per call, so tests and the mock server can replace fetch after this module loads.
  fetchOptions: { customFetchImpl: (input, init) => globalThis.fetch(input, init) },
  plugins: [inferAdditionalFields({ user: { role: { type: "string", required: false } } })],
});

type AuthResult = { error: { status: number; message?: string } | null };

async function authCall(run: () => Promise<AuthResult>) {
  await mocksReady();
  let result: AuthResult;
  try {
    result = await run();
  } catch (cause) {
    throw new ApiError({ kind: "network", message: "Network error", cause });
  }
  if (result.error) throw errorFromResponse(result.error.status, result.error);
}

export const signIn = (input: { email: string; password: string }) =>
  authCall(() => authClient.signIn.email(input));

/** Creates the account and signs it in. */
export const signUp = (input: {
  name: string;
  email: string;
  password: string;
  role: "student" | "peer_mentor";
}) => authCall(() => authClient.signUp.email(input));

export async function signOut() {
  if (isMockMode()) {
    setMockSession(null);
    return;
  }
  const { error } = await authClient.signOut();
  if (error) throw new Error(error.message ?? "Could not log out.");
}

/**
 * The signed-in user, or null. This is the only call that renews the session cookie, so it is
 * also how an active user stays signed in.
 */
export async function fetchCurrentUser(): Promise<CurrentUser | null> {
  await mocksReady();
  const { data, error } = await authClient.getSession();
  if (error) {
    if (error.status === 401) return null;
    throw errorFromResponse(error.status, error);
  }
  return data ? validate(currentUserSchema, data.user) : null;
}
