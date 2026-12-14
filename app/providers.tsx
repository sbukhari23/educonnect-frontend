"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

import { SessionWatcher } from "@/components/layout/SessionWatcher";
import { makeQueryClient } from "@/lib/api/query-client";

export function Providers({ children }: { children: React.ReactNode }) {
  // One client per browser tab; never shared between server requests.
  const [queryClient] = useState(makeQueryClient);
  return (
    <QueryClientProvider client={queryClient}>
      <SessionWatcher />
      {children}
    </QueryClientProvider>
  );
}
