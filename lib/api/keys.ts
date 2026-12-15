import type { ListQuestionsQuery, ListResourcesQuery, PageQuery, SearchQuery } from "./types";

/** Every query key. Each group's first element invalidates the whole group. */
export const keys = {
  session: ["session"] as const,
  communities: {
    all: ["communities"] as const,
    list: (query: PageQuery & { search?: string }) => ["communities", "list", query] as const,
    mine: (query: PageQuery & { status?: string }) => ["communities", "mine", query] as const,
    detail: (id: string) => ["communities", "detail", id] as const,
    byCode: (code: string) => ["communities", "byCode", code.toLowerCase()] as const,
    admin: (query: PageQuery & { search?: string; status?: string }) =>
      ["communities", "admin", query] as const,
  },
  questions: {
    all: ["questions"] as const,
    lists: (communityId: string) => ["questions", "list", communityId] as const,
    list: (communityId: string, query: ListQuestionsQuery) =>
      ["questions", "list", communityId, query] as const,
    thread: (questionId: string) => ["questions", "thread", questionId] as const,
  },
  resources: {
    all: ["resources"] as const,
    lists: (communityId: string) => ["resources", "list", communityId] as const,
    list: (communityId: string, query: ListResourcesQuery) =>
      ["resources", "list", communityId, query] as const,
    detail: (id: string) => ["resources", "detail", id] as const,
    url: (id: string) => ["resources", "url", id] as const,
  },
  search: {
    all: ["search"] as const,
    results: (query: SearchQuery) => ["search", query] as const,
  },
};
