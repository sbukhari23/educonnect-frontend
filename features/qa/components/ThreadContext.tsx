"use client";

import { createContext, useContext } from "react";

import type { CommunitySummary, CurrentUser, Thread } from "@/lib/api/types";

export type ThreadView = {
  community: CommunitySummary;
  thread: Thread;
  user: CurrentUser;
  /** A member of an active course: may answer, comment and vote. */
  member: boolean;
  locked: boolean;
};

const Context = createContext<ThreadView | null>(null);
export const ThreadProvider = Context.Provider;

export function useThreadView() {
  const view = useContext(Context);
  if (!view) throw new Error("Used outside a thread");
  return view;
}
