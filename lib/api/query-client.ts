import { QueryClient } from "@tanstack/react-query";

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      // lib/api/client.ts already retries a failed read once.
      queries: { staleTime: 30_000, retry: false },
      mutations: { retry: false },
    },
  });
}
