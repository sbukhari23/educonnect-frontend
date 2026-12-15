"use client";

import { SearchX } from "lucide-react";
import { useEffect, useState } from "react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { TextField } from "@/components/ui/TextField";
import { SEARCH_QUERY_MAX_LENGTH } from "@/lib/limits";
import { useQueryParams } from "@/lib/useQueryParams";

import { useCommunities } from "../api";
import { CommunityCard } from "./CommunityCard";

const PAGE_SIZE = 12;

export function BrowseCommunities() {
  const { params, update } = useQueryParams();
  const search = params.get("q") ?? "";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const [text, setText] = useState(search);
  const query = useCommunities({ search: search || undefined, page, limit: PAGE_SIZE });

  // Typing waits a moment before the list changes.
  useEffect(() => {
    if (text === search) return;
    const timer = setTimeout(() => update({ q: text.trim() || undefined, page: undefined }), 300);
    return () => clearTimeout(timer);
  }, [text, search, update]);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-h1">Browse courses</h1>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          update({ q: text.trim() || undefined, page: undefined });
        }}
        className="max-w-md"
      >
        <TextField
          label="Search courses"
          hint="Search by course name or code."
          type="search"
          value={text}
          maxLength={SEARCH_QUERY_MAX_LENGTH}
          onChange={(event) => setText(event.target.value)}
        />
      </form>
      <QueryBoundary
        query={query}
        loadingLabel="Loading courses"
        loadingRows={4}
        empty={
          <EmptyState
            icon={SearchX}
            title={search ? "No courses match your search" : "No courses yet"}
            description={
              search
                ? "Check the spelling, or try the course code."
                : "Courses appear here when an administrator adds them."
            }
          />
        }
      >
        {({ items, meta }) => (
          <>
            <p role="status" className="text-body-sm text-content-secondary">
              {meta.total} {meta.total === 1 ? "course" : "courses"}
              {search && ` match “${search}”`}
            </p>
            <ul className="xl:grid-cols-3 grid gap-4 md:grid-cols-2">
              {items.map((community) => (
                <CommunityCard key={community.id} community={community} />
              ))}
            </ul>
            <Pagination
              page={meta.page}
              pageCount={Math.ceil(meta.total / meta.limit)}
              onPageChange={(next) => update({ page: next })}
              label="Course pages"
            />
          </>
        )}
      </QueryBoundary>
    </div>
  );
}
