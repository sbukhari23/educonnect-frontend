// Server-side session check. Import only from server components.
import { getSessionCookie } from "better-auth/cookies";
import { cookies, headers } from "next/headers";
import { forbidden, redirect } from "next/navigation";
import { cache } from "react";
import { z } from "zod";

import type { CurrentUser, UserRole } from "@/lib/api/types";
import { parseEnv } from "@/lib/env";
import { routes } from "@/lib/routes";

import { isMockMode, mockUser, SESSION_COOKIE } from "./mock";

const sessionSchema = z
  .object({
    user: z.object({
      id: z.string(),
      name: z.string(),
      email: z.string(),
      role: z.enum(["student", "peer_mentor", "admin"]),
      status: z.enum(["active", "suspended"]),
    }),
  })
  .nullable();

type Session = CurrentUser | "suspended" | null;

/** Free-tier servers sleep, so the first call can take most of a minute. */
const TIMEOUT_MS = 60_000;

/** Asked once per request. Throws if the backend cannot answer, so error.tsx offers a retry. */
export const getSession = cache(async (): Promise<Session> => {
  if (isMockMode()) {
    const user = mockUser((await cookies()).get(SESSION_COOKIE)?.value);
    return user?.status === "suspended" ? "suspended" : user;
  }

  const incoming = await headers();
  if (!getSessionCookie(incoming)) return null;

  const response = await fetch(`${parseEnv(process.env).backendOrigin}/api/v1/auth/get-session`, {
    headers: { cookie: incoming.get("cookie") ?? "" },
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (response.status === 401) return null;
  if (response.status === 403) return "suspended";
  if (!response.ok) throw new Error(`Session check failed (${response.status})`);

  const user = sessionSchema.parse(await response.json())?.user;
  if (!user) return null;
  return user.status === "suspended" ? "suspended" : user;
});

export async function requireUser(): Promise<CurrentUser> {
  const session = await getSession();
  if (session === "suspended") redirect(routes.suspended);
  // A stale cookie gets past the proxy; the login page is public, so this cannot loop.
  if (!session) redirect(routes.login);
  return session;
}

export async function requireRole(...roles: UserRole[]): Promise<CurrentUser> {
  const user = await requireUser();
  if (!roles.includes(user.role)) forbidden();
  return user;
}

export const requireAdmin = () => requireRole("admin");
