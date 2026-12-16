"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api, type Page } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { invalidate, invalidates, optimisticUpdate } from "@/lib/api/invalidation";
import { keys } from "@/lib/api/keys";
import {
  communityRecordSchema,
  communitySchema,
  membershipSchema,
  myCommunitySchema,
} from "@/lib/api/schemas";
import type { CommunityBody, CommunityStatus, CommunitySummary, PageQuery } from "@/lib/api/types";
import { MAX_PAGE_SIZE } from "@/lib/limits";

type ListQuery = PageQuery & { search?: string };
type StatusQuery = ListQuery & { status?: CommunityStatus | "all" };

export function useCommunities(query: ListQuery = {}) {
  return useQuery({
    queryKey: keys.communities.list(query),
    queryFn: ({ signal }) => api.list("/communities", { query, schema: communitySchema, signal }),
  });
}

export function useMyCommunities(query: PageQuery & { status?: CommunityStatus | "all" } = {}) {
  return useQuery({
    queryKey: keys.communities.mine(query),
    queryFn: ({ signal }) =>
      api.list("/communities/me", { query, schema: myCommunitySchema, signal }),
  });
}

export function useCommunity(id: string) {
  return useQuery({
    queryKey: keys.communities.detail(id),
    queryFn: ({ signal }) => api.get(`/communities/${id}`, { schema: communitySchema, signal }),
  });
}

/**
 * The backend has no lookup by code, so find it among the user's courses, then among all active
 * ones. Pages use codes in addresses (docs/DECISIONS.md).
 */
export function useCommunityByCode(code: string) {
  return useQuery({
    queryKey: keys.communities.byCode(code),
    queryFn: async ({ signal }): Promise<CommunitySummary> => {
      const find = (list: CommunitySummary[]) =>
        list.find((c) => c.code.toLowerCase() === code.toLowerCase());
      const mine = await api.list("/communities/me", {
        query: { status: "all", limit: MAX_PAGE_SIZE },
        schema: myCommunitySchema,
        signal,
      });
      const own = find(mine.items);
      if (own) return own;
      const all = await api.list("/communities", {
        query: { search: code, limit: MAX_PAGE_SIZE },
        schema: communitySchema,
        signal,
      });
      const found = find(all.items);
      if (!found) throw new ApiError({ kind: "http", status: 404, message: "Course not found" });
      return found;
    },
  });
}

/** Joins or leaves at once on screen, and rolls back if the server refuses. */
export function useMembership(communityId: string) {
  const client = useQueryClient();
  return useMutation({
    scope: { id: `membership-${communityId}` },
    mutationFn: async (join: boolean) => {
      const path = `/communities/${communityId}/membership`;
      if (join) await api.post(path, { schema: membershipSchema });
      else await api.delete(path);
    },
    onMutate: async (join) => {
      const change = (c: CommunitySummary): CommunitySummary =>
        c.id !== communityId || c.isMember === join
          ? c
          : { ...c, isMember: join, memberCount: c.memberCount + (join ? 1 : -1) };
      const undoDetail = await optimisticUpdate<CommunitySummary>(
        client,
        keys.communities.detail(communityId),
        change,
      );
      const undoCode = await optimisticUpdate<CommunitySummary>(
        client,
        [...keys.communities.all, "byCode"],
        change,
      );
      const undoLists = await optimisticUpdate<Page<CommunitySummary>>(
        client,
        [...keys.communities.all, "list"],
        (page) => ({ ...page, items: page.items.map(change) }),
      );
      return () => {
        undoDetail();
        undoCode();
        undoLists();
      };
    },
    onError: (_error, _join, undo) => undo?.(),
    onSettled: () => invalidate(client, invalidates.membership()),
  });
}

export function useAdminCommunities(query: StatusQuery = {}) {
  return useQuery({
    queryKey: keys.communities.admin(query),
    queryFn: ({ signal }) =>
      api.list("/admin/communities", { query, schema: communitySchema, signal }),
  });
}

function useAdminWrite<V, R>(mutationFn: (variables: V) => Promise<R>) {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => invalidate(client, invalidates.community()),
  });
}

export const useCreateCommunity = () =>
  useAdminWrite((body: CommunityBody) =>
    api.post("/admin/communities", { body, schema: communityRecordSchema }),
  );

export const useUpdateCommunity = (id: string) =>
  useAdminWrite((body: Partial<CommunityBody>) =>
    api.patch(`/admin/communities/${id}`, { body, schema: communityRecordSchema }),
  );

// Proposed route: not in the backend yet (features.unarchive).
export const useUnarchiveCommunity = () =>
  useAdminWrite((id: string) =>
    api.patch(`/admin/communities/${id}/unarchive`, { schema: communityRecordSchema }),
  );

export const useArchiveCommunity = () =>
  useAdminWrite((id: string) =>
    api.patch(`/admin/communities/${id}/archive`, { schema: communityRecordSchema }),
  );
