"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { HistoryTracker } from "@/components/layout/HistoryTracker";
import { SessionWatcher } from "@/components/layout/SessionWatcher";
import { mocksReady } from "@/lib/api/mock-ready";
import { makeQueryClient } from "@/lib/api/query-client";

export function Providers({ children }: { children: React.ReactNode }) {
  // One client per browser tab; never shared between server requests.
  const [queryClient] = useState(makeQueryClient);
  // Starts the mock worker early in mock mode; a no-op otherwise.
  useEffect(() => void mocksReady(), []);
  return (
    <QueryClientProvider client={queryClient}>
      <SessionWatcher />
      <HistoryTracker />
      {children}
    </QueryClientProvider>
  );
}
