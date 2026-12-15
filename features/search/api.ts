"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { keys } from "@/lib/api/keys";
import { searchMetaSchema, searchResultSchema } from "@/lib/api/schemas";
import type { SearchMeta, SearchQuery } from "@/lib/api/types";

// PROVISIONAL (Q-9): the backend says which mode answered in `meta`, as Q-7 asks.
export function useSearch(query: SearchQuery) {
  return useQuery({
    queryKey: keys.search.results(query),
    enabled: query.q.trim() !== "",
    placeholderData: keepPreviousData,
    queryFn: async ({ signal }) => {
      const { items, meta } = await api.list("/search", {
        query,
        schema: searchResultSchema,
        signal,
      });
      return { items, meta: searchMetaSchema.parse(meta) satisfies SearchMeta };
    },
  });
}
