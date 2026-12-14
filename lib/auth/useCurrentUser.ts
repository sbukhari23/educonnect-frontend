"use client";

import { useQuery } from "@tanstack/react-query";

import { keys } from "@/lib/api/keys";

import { fetchCurrentUser } from "./client";

/** `data` is the user (name, email, role, status), or null when signed out. */
export function useCurrentUser() {
  return useQuery({ queryKey: keys.session, queryFn: fetchCurrentUser });
}
