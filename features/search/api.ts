"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { keys } from "@/lib/api/keys";
import { searchAnswerSchema } from "@/lib/api/schemas";
import type { SearchQuery } from "@/lib/api/types";
import { SEARCH_TEXT_MIN_LENGTH } from "@/lib/limits";

export function useSearch(query: SearchQuery) {
  return useQuery({
    queryKey: keys.search.results(query),
    enabled: query.q.trim().length >= SEARCH_TEXT_MIN_LENGTH,
    placeholderData: keepPreviousData,
    queryFn: async ({ signal }) => {
      const { data, meta } = await api.getWithMeta("/search", {
        query,
        schema: searchAnswerSchema,
        signal,
      });
      return { ...data, meta };
    },
  });
}
