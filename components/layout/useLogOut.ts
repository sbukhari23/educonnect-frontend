"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { signOut } from "@/lib/auth/client";
import { routes } from "@/lib/routes";

import { useToast } from "../ui/Toast";

export function useLogOut() {
  const router = useRouter();
  const toast = useToast();
  return useCallback(async () => {
    try {
      await signOut();
      router.replace(routes.login);
      // Drops server-rendered pages cached for the old session.
      router.refresh();
    } catch {
      toast({ tone: "danger", title: "Could not log out", description: "Try again." });
    }
  }, [router, toast]);
}
