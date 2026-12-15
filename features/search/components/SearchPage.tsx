"use client";

import { FileText, MessageCircleQuestion, MessageSquareReply, Search, SearchX } from "lucide-react";
import { useState } from "react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { AiLabel } from "@/components/ui/AiLabel";
import { Button } from "@/components/ui/Button";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { Pagination } from "@/components/ui/Pagination";
import { RelativeTime } from "@/components/ui/RelativeTime";
import { Select } from "@/components/ui/Select";
import { TextField } from "@/components/ui/TextField";
import { useMyCommunities } from "@/features/communities/api";
import type { MyCommunitySummary, SearchResult, SearchType } from "@/lib/api/types";
import { features } from "@/lib/features";
import { SEARCH_TEXT_MAX_LENGTH, SEARCH_TEXT_MIN_LENGTH } from "@/lib/limits";
import { routes } from "@/lib/routes";
import { useQueryParams } from "@/lib/useQueryParams";

import { useSearch } from "../api";

const PAGE_SIZE = 20;

const typeInfo = {
  question: { label: "Question", icon: MessageCircleQuestion },
  answer: { label: "Answer", icon: MessageSquareReply },
  resource: { label: "Resource", icon: FileText },
} as const;

const typeOptions = (Object.keys(typeInfo) as SearchType[])
  .filter((value) => value !== "resource" || features.resources)
  .map((value) => ({
    value,
    label: `${typeInfo[value].label}s`,
  }));

function hrefOf(result: SearchResult) {
  const code = result.community.code;
  if (result.postType === "resource") return routes.resource(code, result.id);
  if (result.postType === "answer" && result.parentId) {
    return `${routes.question(code, result.parentId)}#answer-${result.id}`;
  }
  return routes.question(code, result.id);
}

type Answer = NonNullable<ReturnType<typeof useSearch>["data"]>;

function ModeNotice({ answer }: { answer: Answer }) {
  if (answer.mode === "semantic") {
    return (
      <p className="flex flex-wrap items-center gap-2 text-body-sm text-content-secondary">
        <AiLabel kind="ranked" /> Results are ranked by meaning. {answer.aiQuota.remaining} of{" "}
        {answer.aiQuota.limit} AI searches left today.
      </p>
    );
  }
  return (
    <div className="flex flex-col items-start gap-2">
      <AiLabel kind="keyword" />
      <InlineAlert tone="warning">{answer.notice ?? "Showing keyword results."}</InlineAlert>
    </div>
  );
}

function ResultItem({ result }: { result: SearchResult }) {
  const { label, icon: Icon } = typeInfo[result.postType];
  const title = result.title ?? result.parentTitle ?? "Answer";
  return (
    <Card as="li" className="flex flex-col gap-2">
      <p className="flex items-center gap-2 text-caption font-semibold text-content-secondary">
        <Icon aria-hidden="true" className="size-4" />
        {label}
        <span aria-hidden="true">·</span>
        {result.community.code}
      </p>
      <h2 className="text-h3">
        <Link href={hrefOf(result)}>{title}</Link>
      </h2>
      <p className="line-clamp-2 text-body-sm">{result.snippet}</p>
      <p className="flex flex-wrap gap-x-2 text-body-sm text-content-secondary">
        <span>{result.author.name}</span>
        <span aria-hidden="true">·</span>
        <RelativeTime date={result.createdAt} />
      </p>
    </Card>
  );
}

/** S-16: nothing found. Offers to ask the question in one of the user's courses. */
function NoResults({ q, courses }: { q: string; courses: MyCommunitySummary[] }) {
  return (
    <EmptyState
      icon={SearchX}
      title={`No results for “${q}”`}
      description={
        courses.length > 0
          ? "Try different words, or ask it as a question in one of your courses."
          : "Try different words, or join a course to ask it as a question."
      }
      action={
        <div className="flex flex-wrap justify-center gap-3">
          {courses.slice(0, 4).map((course) => (
            <Link
              key={course.id}
              href={`${routes.ask(course.code)}?title=${encodeURIComponent(q.slice(0, 200))}`}
              variant="button"
              className={buttonVariants({ variant: "secondary" })}
            >
              Ask in {course.code}
            </Link>
          ))}
          {courses.length === 0 && (
            <Link href={routes.communities} variant="button" className={buttonVariants()}>
              Browse courses
            </Link>
          )}
        </div>
      }
    />
  );
}

export function SearchPage() {
  const { params, update } = useQueryParams();
  const q = (params.get("q") ?? "").trim();
  const tooShort = q !== "" && q.length < SEARCH_TEXT_MIN_LENGTH;
  const communityId = params.get("communityId") ?? "";
  const type = (params.get("type") ?? "") as SearchType | "";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const [text, setText] = useState(q);
  const courses = useMyCommunities({ status: "active", limit: 50 });
  const search = useSearch({
    q,
    communityId: communityId || undefined,
    type: type || undefined,
    page,
    limit: PAGE_SIZE,
  });
  const myCourses = courses.data?.items ?? [];

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-h1">Search</h1>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          update({ q: text.trim() || undefined, page: undefined });
        }}
        className="flex flex-col gap-4"
      >
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <TextField
              label="Search questions and answers"
              type="search"
              value={text}
              maxLength={SEARCH_TEXT_MAX_LENGTH}
              onChange={(event) => setText(event.target.value)}
            />
          </div>
          <Button type="submit">
            <Search aria-hidden="true" className="size-4" />
            Search
          </Button>
        </div>
        <div className="flex flex-col gap-4 md:flex-row">
          <Select
            label="Course"
            value={communityId}
            placeholder="All courses"
            options={myCourses.map((course) => ({
              value: course.id,
              label: `${course.code} ${course.name}`,
            }))}
            onChange={(event) => update({ communityId: event.target.value, page: undefined })}
          />
          <Select
            label="Show"
            value={type}
            placeholder="Everything"
            options={typeOptions}
            onChange={(event) => update({ type: event.target.value, page: undefined })}
          />
        </div>
      </form>
      {q === "" || tooShort ? (
        <EmptyState
          icon={Search}
          title="Search questions and answers"
          description={
            tooShort
              ? `Type at least ${SEARCH_TEXT_MIN_LENGTH} characters.`
              : "Type a topic, a question or a course code."
          }
        />
      ) : (
        <QueryBoundary
          query={search}
          loadingLabel="Searching"
          loadingRows={4}
          empty={
            <NoResults
              q={q}
              courses={communityId ? myCourses.filter((c) => c.id === communityId) : myCourses}
            />
          }
        >
          {(answer) => (
            <>
              <ModeNotice answer={answer} />
              <p role="status" className="text-body-sm text-content-secondary">
                {answer.meta.total} {answer.meta.total === 1 ? "result" : "results"} for “{q}”
              </p>
              <ul className="flex flex-col gap-3">
                {answer.items.map((result) => (
                  <ResultItem key={`${result.postType}-${result.id}`} result={result} />
                ))}
              </ul>
              <Pagination
                page={answer.meta.page}
                pageCount={Math.ceil(answer.meta.total / answer.meta.limit)}
                onPageChange={(next) => update({ page: next })}
                label="Result pages"
              />
            </>
          )}
        </QueryBoundary>
      )}
    </div>
  );
}
