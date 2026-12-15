"use client";

import { BookOpen, Search } from "lucide-react";
import Form from "next/form";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { controlClasses } from "@/components/ui/Field";
import { IconButton } from "@/components/ui/IconButton";
import { Link } from "@/components/ui/Link";
import { focusRing } from "@/components/ui/styles";
import { useMyCommunities } from "@/features/communities/api";
import { SEARCH_QUERY_MAX_LENGTH } from "@/lib/limits";
import { routes } from "@/lib/routes";

export function HomeScreen({ firstName }: { firstName: string }) {
  const query = useMyCommunities({ status: "active", limit: 50 });
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1">Hello, {firstName}</h1>
      <Form action={routes.search} role="search" className="flex max-w-xl gap-2">
        <input
          type="search"
          name="q"
          aria-label="Search questions and resources"
          placeholder="Search questions and resources"
          maxLength={SEARCH_QUERY_MAX_LENGTH}
          required
          className={`${controlClasses} ${focusRing}`}
        />
        <IconButton type="submit" label="Search" icon={Search} />
      </Form>
      <section aria-labelledby="my-courses" className="flex flex-col gap-4">
        <h2 id="my-courses" className="text-h2">
          My courses
        </h2>
        <QueryBoundary
          query={query}
          loadingLabel="Loading your courses"
          loadingRows={3}
          empty={
            <EmptyState
              icon={BookOpen}
              title="You have not joined any courses yet"
              description="Join your courses to see their questions and study material."
              action={
                <Link href={routes.communities} variant="button" className={buttonVariants()}>
                  Browse courses
                </Link>
              }
            />
          }
        >
          {({ items }) => (
            <ul className="xl:grid-cols-3 grid gap-4 md:grid-cols-2">
              {items.map((course) => (
                <Card as="li" key={course.id} className="flex flex-col gap-1">
                  <p className="text-caption font-semibold text-content-secondary">{course.code}</p>
                  <h3 className="text-h3">
                    <Link href={routes.community(course.code)}>{course.name}</Link>
                  </h3>
                  <p className="text-body-sm text-content-secondary">
                    {course.memberCount} {course.memberCount === 1 ? "member" : "members"}
                  </p>
                </Card>
              ))}
            </ul>
          )}
        </QueryBoundary>
      </section>
    </div>
  );
}
