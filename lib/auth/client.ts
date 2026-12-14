// The only place the browser talks to Better Auth. Session hooks are added in P4.3.
import { createAuthClient } from "better-auth/react";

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
