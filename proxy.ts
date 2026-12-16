// Optimistic check only: is there a session cookie? The layouts verify the session server-side
// (lib/auth/session.ts) and the backend enforces every request.
import { getSessionCookie } from "better-auth/cookies";
import { type NextRequest, NextResponse } from "next/server";

import { isProtectedPath, routes } from "@/lib/routes";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (!isProtectedPath(pathname) || getSessionCookie(request)) return NextResponse.next();

  const login = new URL(routes.login, request.url);
  login.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/home/:path*", "/search/:path*", "/my-courses/:path*", "/c/:path*", "/admin/:path*"],
};
