"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { invalidate, invalidates } from "@/lib/api/invalidation";
import { keys } from "@/lib/api/keys";
import { resourceSchema, resourceUrlSchema } from "@/lib/api/schemas";
import type { ListResourcesQuery, ResourceBody } from "@/lib/api/types";
import { uploadFile } from "@/lib/api/upload";

// PROVISIONAL (Q-9): paths and field names follow the backend's plan, not a built API.
export const RESOURCE_FILE_FIELD = "file";

export function useResources(communityId: string, query: ListResourcesQuery = {}) {
  return useQuery({
    queryKey: keys.resources.list(communityId, query),
    queryFn: ({ signal }) =>
      api.list(`/communities/${communityId}/resources`, { query, schema: resourceSchema, signal }),
  });
}

export function useResource(id: string) {
  return useQuery({
    queryKey: keys.resources.detail(id),
    queryFn: ({ signal }) => api.get(`/resources/${id}`, { schema: resourceSchema, signal }),
  });
}

/** Step 1 of an upload: the details. The record exists, without a file, until step 2. */
export function useCreateResource(communityId: string) {
  return useMutation({
    mutationFn: (body: ResourceBody) =>
      api.post(`/communities/${communityId}/resources`, { body, schema: resourceSchema }),
  });
}

/** Step 2: the file. Calling it again for the same resource is a retry; the details are kept. */
export function useUploadResourceFile(communityId: string, id: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: {
      file: File;
      onProgress?: (percent: number) => void;
      signal?: AbortSignal;
    }) =>
      uploadFile({
        path: `/resources/${id}/file`,
        fieldName: RESOURCE_FILE_FIELD,
        schema: resourceSchema,
        ...input,
      }),
    onSuccess: () => invalidate(client, invalidates.resource(communityId, id)),
  });
}

export function useEditResource(communityId: string, id: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (body: Partial<ResourceBody>) =>
      api.patch(`/resources/${id}`, { body, schema: resourceSchema }),
    onSuccess: () => invalidate(client, invalidates.resource(communityId, id)),
  });
}

export function useDeleteResource(communityId: string, id: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => api.delete(`/resources/${id}`),
    onSuccess: () => {
      client.removeQueries({ queryKey: keys.resources.detail(id) });
      return invalidate(client, [keys.resources.lists(communityId), keys.search.all]);
    },
  });
}

export const fetchResourceUrl = (id: string, disposition: "inline" | "attachment") =>
  api.get(`/resources/${id}/url`, { query: { disposition }, schema: resourceUrlSchema });

const EXPIRY_MARGIN_MS = 30_000;
const MIN_REFRESH_MS = 5_000;

/** A preview link that is renewed before it expires. */
export function useResourceUrl(id: string, enabled: boolean) {
  return useQuery({
    queryKey: keys.resources.url(id),
    queryFn: () => fetchResourceUrl(id, "inline"),
    enabled,
    staleTime: 0,
    gcTime: 0,
    refetchInterval: (query) =>
      query.state.data
        ? Math.max(
            MIN_REFRESH_MS,
            new Date(query.state.data.expiresAt).getTime() - Date.now() - EXPIRY_MARGIN_MS,
          )
        : false,
  });
}
