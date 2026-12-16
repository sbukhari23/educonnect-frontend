"use client";

import { MessageSquareText } from "lucide-react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { EmptyState } from "@/components/ui/EmptyState";
import { Link } from "@/components/ui/Link";
import { Pagination } from "@/components/ui/Pagination";
import { Select } from "@/components/ui/Select";
import { StatusChip } from "@/components/ui/StatusChip";
import { useCommunityContext } from "@/features/communities/components/CommunityShell";
import type { Question, QuestionSort } from "@/lib/api/types";
import { routes } from "@/lib/routes";
import { useQueryParams } from "@/lib/useQueryParams";

import { useQuestions } from "../api";
import { PostMeta } from "./PostMeta";

const PAGE_SIZE = 20;
const sortOptions = [
  { value: "recent", label: "Recent" },
  { value: "votes", label: "Top voted" },
];

function QuestionItem({ question, code }: { question: Question; code: string }) {
  return (
    <Card as="li" className="flex flex-col gap-2">
      <h2 className="text-h3">
        <Link href={routes.question(code, question.id)}>{question.title}</Link>
      </h2>
      <PostMeta
        verb="asked"
        author={question.author}
        createdAt={question.createdAt}
        isEdited={question.isEdited}
      />
      <div className="flex flex-wrap items-center gap-3 text-body-sm text-content-secondary">
        <span>
          {question.answerCount} {question.answerCount === 1 ? "answer" : "answers"}
        </span>
        {question.hasAcceptedAnswer && <StatusChip status="accepted" />}
        {question.threadState !== "open" && <StatusChip status={question.threadState} />}
      </div>
    </Card>
  );
}

export function QuestionList() {
  const community = useCommunityContext();
  const { params, update } = useQueryParams();
  const sort: QuestionSort = params.get("sort") === "votes" ? "votes" : "recent";
  const unanswered = params.get("unanswered") === "1";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const query = useQuestions(community.id, {
    sort,
    unanswered: unanswered || undefined,
    page,
    limit: PAGE_SIZE,
  });
  const canAsk = community.isMember && community.status === "active";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:gap-4">
        <Select
          label="Sort by"
          value={sort}
          options={sortOptions}
          onChange={(event) => update({ sort: event.target.value, page: undefined })}
        />
        <Checkbox
          label="Unanswered only"
          checked={unanswered}
          onChange={(event) =>
            update({ unanswered: event.target.checked ? "1" : undefined, page: undefined })
          }
        />
      </div>
      <QueryBoundary
        query={query}
        loadingLabel="Loading questions"
        loadingRows={4}
        empty={
          <EmptyState
            icon={MessageSquareText}
            title={unanswered ? "No unanswered questions" : "No questions yet"}
            description={
              unanswered
                ? "Every question here has an answer."
                : canAsk
                  ? "Be the first to ask something about this course."
                  : "Questions appear here once members ask them."
            }
            action={
              canAsk && !unanswered ? (
                <Link
                  href={routes.ask(community.code)}
                  variant="button"
                  className={buttonVariants()}
                >
                  Ask a question
                </Link>
              ) : undefined
            }
          />
        }
      >
        {({ items, meta }) => (
          <>
            <p role="status" className="text-body-sm text-content-secondary">
              {meta.total} {meta.total === 1 ? "question" : "questions"}
            </p>
            <ul className="flex flex-col gap-3">
              {items.map((question) => (
                <QuestionItem key={question.id} question={question} code={community.code} />
              ))}
            </ul>
            <Pagination
              page={meta.page}
              pageCount={Math.ceil(meta.total / meta.limit)}
              onPageChange={(next) => update({ page: next })}
              label="Question pages"
            />
          </>
        )}
      </QueryBoundary>
    </div>
  );
}
