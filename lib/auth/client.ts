// The only place the browser talks to Better Auth.
import { createAuthClient } from "better-auth/react";

import { validate } from "@/lib/api/client";
import { errorFromResponse } from "@/lib/api/errors";
import { mocksReady } from "@/lib/api/mock-ready";
import { currentUserSchema } from "@/lib/api/schemas";
import type { CurrentUser } from "@/lib/api/types";

import { isMockMode, setMockSession } from "./mock";

export const authClient = createAuthClient({ basePath: "/api/v1/auth" });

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
