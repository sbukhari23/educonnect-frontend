"use client";

import type { UseQueryResult } from "@tanstack/react-query";
import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { ApiError, userMessage } from "@/lib/api/errors";

import { Button } from "../ui/Button";
import { EmptyState } from "../ui/EmptyState";
import { SkeletonList } from "../ui/Skeleton";

const isEmptyData = (data: unknown) =>
  Array.isArray(data)
    ? data.length === 0
    : Array.isArray((data as { items?: unknown })?.items) &&
      (data as { items: unknown[] }).items.length === 0;

type Props<T> = {
  query: UseQueryResult<T>;
  children: (data: T) => ReactNode;
  /** Shown instead of the children when there is nothing to list. */
  empty?: ReactNode;
  isEmpty?: (data: T) => boolean;
  loadingLabel?: string;
  loadingRows?: number;
};

/** The loading, error and empty states every data screen needs. */
export function QueryBoundary<T>({
  query,
  children,
  empty,
  isEmpty = isEmptyData,
  loadingLabel,
  loadingRows,
}: Props<T>) {
  if (query.isPending) return <SkeletonList rows={loadingRows} label={loadingLabel} />;
  if (query.isError) {
    const gone = query.error instanceof ApiError && query.error.status === 404;
    return (
      <div role="alert">
        <EmptyState
          icon={TriangleAlert}
          title={gone ? "Not found" : "Could not load this"}
          description={userMessage(query.error)}
          action={
            gone ? undefined : (
              <Button onClick={() => void query.refetch()} loading={query.isFetching}>
                Try again
              </Button>
            )
          }
        />
      </div>
    );
  }
  if (empty && isEmpty(query.data)) return empty;
  return <>{children(query.data)}</>;
}
