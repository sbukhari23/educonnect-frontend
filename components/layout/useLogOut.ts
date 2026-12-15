"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { signOut } from "@/lib/auth/client";
import { clearDrafts } from "@/lib/drafts";
import { routes } from "@/lib/routes";

import { useToast } from "../ui/Toast";

export function useLogOut() {
  const router = useRouter();
  const toast = useToast();
  const queryClient = useQueryClient();
  return useCallback(async () => {
    try {
      await signOut();
      // Nothing from this account may be shown to the next one.
      queryClient.clear();
      clearDrafts();
      router.replace(routes.login);
      // Drops server-rendered pages cached for the old session.
      router.refresh();
    } catch {
      toast({ tone: "danger", title: "Could not log out", description: "Try again." });
    }
  }, [router, toast, queryClient]);
}
