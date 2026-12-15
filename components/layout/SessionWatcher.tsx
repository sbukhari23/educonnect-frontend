"use client";

import { useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { setUnauthorizedHandler } from "@/lib/api/client";
import { fetchCurrentUser } from "@/lib/auth/client";
import { clearDrafts } from "@/lib/drafts";
import { isProtectedPath, routes } from "@/lib/routes";

/** How long after the last renewal the next click or key press renews the session again. */
export const RENEW_AFTER_MS = 5 * 60 * 1000;

/**
 * Ends the session in the UI on any 401, and renews it while the user is active. There is no
 * idle timer: without activity nothing is sent, so the backend's 30-minute timeout still applies.
 */
export function SessionWatcher() {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const renewedAt = useRef(0);

  useEffect(() => {
    if (!isProtectedPath(pathname)) return;
    // The server has just checked the session for this page.
    renewedAt.current ||= Date.now();
    let ended = false;

    function expire() {
      if (ended) return;
      ended = true;
      queryClient.clear();
      clearDrafts();
      const next = `${pathname}${window.location.search}`;
      router.replace(`${routes.login}?reason=expired&next=${encodeURIComponent(next)}`);
    }

    function renew() {
      if (Date.now() - renewedAt.current < RENEW_AFTER_MS) return;
      renewedAt.current = Date.now();
      // A network failure is not a sign-out; the next request will tell.
      fetchCurrentUser().then(
        (user) => !user && expire(),
        () => {},
      );
    }

    setUnauthorizedHandler(expire);
    window.addEventListener("pointerdown", renew);
    window.addEventListener("keydown", renew);
    return () => {
      setUnauthorizedHandler(undefined);
      window.removeEventListener("pointerdown", renew);
      window.removeEventListener("keydown", renew);
    };
  }, [pathname, router, queryClient]);

  return null;
}
