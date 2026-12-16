"use client";

import { BookOpen } from "lucide-react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Link } from "@/components/ui/Link";
import { Pagination } from "@/components/ui/Pagination";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { useQueryParams } from "@/lib/useQueryParams";

import { useMyCommunities } from "../api";

const PAGE_SIZE = 12;
const filters = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "archived", label: "Archived" },
] as const;

type Filter = (typeof filters)[number]["value"];

const emptyTitles: Record<Filter, string> = {
  all: "You have not joined any courses yet",
  active: "No active courses",
  archived: "No archived courses",
};

export function MyCourses() {
  const { params, update } = useQueryParams();
  const status = filters.find((f) => f.value === params.get("status"))?.value ?? "all";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const query = useMyCommunities({ status, page, limit: PAGE_SIZE });
  const browse = (
    <Link href={routes.communities} variant="button" className={buttonVariants()}>
      Browse courses
    </Link>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-h1">My courses</h1>
        {browse}
      </div>
      <div role="group" aria-label="Show courses" className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={status === filter.value}
            onClick={() =>
              update({
                status: filter.value === "all" ? undefined : filter.value,
                page: undefined,
              })
            }
            className={cn(
              buttonVariants({ variant: status === filter.value ? "primary" : "secondary" }),
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <QueryBoundary
        query={query}
        loadingLabel="Loading your courses"
        loadingRows={3}
        empty={
          <EmptyState
            icon={BookOpen}
            title={emptyTitles[status]}
            description={
              status === "archived"
                ? "Courses you joined appear here after they are archived."
                : "Join your courses to see their questions and study material."
            }
          />
        }
      >
        {({ items, meta }) => (
          <>
            <p role="status" className="text-body-sm text-content-secondary">
              {meta.total} {meta.total === 1 ? "course" : "courses"}
            </p>
            <ul className="xl:grid-cols-3 grid gap-4 md:grid-cols-2">
              {items.map((course) => (
                <Card as="li" key={course.id} className="flex flex-col gap-2">
                  <p className="text-caption font-semibold text-content-secondary">{course.code}</p>
                  <h2 className="text-h3">
                    <Link href={routes.community(course.code)}>{course.name}</Link>
                  </h2>
                  <p className="text-body-sm text-content-secondary">
                    {course.memberCount} {course.memberCount === 1 ? "member" : "members"}
                  </p>
                  {course.status === "archived" && (
                    <div>
                      <Tag>Archived</Tag>
                    </div>
                  )}
                </Card>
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
