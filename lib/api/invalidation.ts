import type { QueryClient, QueryKey } from "@tanstack/react-query";

import { keys } from "./keys";

/** What each write makes stale. Lists carry answer counts and scores, so thread writes hit them. */
export const invalidates = {
  membership: () => [keys.communities.all],
  community: () => [keys.communities.all],
  question: (communityId: string) => [keys.questions.lists(communityId)],
  thread: (communityId: string, questionId: string) => [
    keys.questions.thread(questionId),
    keys.questions.lists(communityId),
  ],
  /** A resource changed: its page, the course's list, and any search results. */
  resource: (communityId: string, id: string) => [
    keys.resources.detail(id),
    keys.resources.lists(communityId),
    keys.search.all,
  ],
};

export function invalidate(client: QueryClient, queryKeys: QueryKey[]) {
  return Promise.all(queryKeys.map((queryKey) => client.invalidateQueries({ queryKey })));
}

/**
 * Changes every cached query under `queryKey` before the server answers.
 * Returns a function that puts the old values back.
 */
export async function optimisticUpdate<T>(
  client: QueryClient,
  queryKey: QueryKey,
  update: (old: T) => T,
) {
  await client.cancelQueries({ queryKey });
  const snapshot = client.getQueriesData<T>({ queryKey });
  client.setQueriesData<T>({ queryKey }, (old) => (old === undefined ? old : update(old)));
  return () => snapshot.forEach(([key, data]) => client.setQueryData(key, data));
}
