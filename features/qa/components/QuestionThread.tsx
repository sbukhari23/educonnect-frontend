"use client";

import { Lock } from "lucide-react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { useCommunityByCode } from "@/features/communities/api";
import { JoinButton } from "@/features/communities/components/MembershipButtons";
import { useCurrentUser } from "@/lib/auth/useCurrentUser";
import { routes } from "@/lib/routes";

import { useThread } from "../api";
import { AnswerCard } from "./AnswerCard";
import { AnswerForm } from "./AnswerForm";
import { QuestionCard } from "./QuestionCard";
import { ThreadProvider } from "./ThreadContext";

export function QuestionThread({ code, questionId }: { code: string; questionId: string }) {
  const community = useCommunityByCode(code);
  const thread = useThread(questionId);
  const user = useCurrentUser();

  return (
    <QueryBoundary query={community} loadingLabel="Loading question" loadingRows={3}>
      {(course) => (
        <QueryBoundary query={thread} loadingLabel="Loading question" loadingRows={3}>
          {(question) => (
            <QueryBoundary query={user} loadingLabel="Loading question" loadingRows={3}>
              {(me) => {
                if (!me) return null;
                const member = course.isMember && course.status === "active";
                const locked = question.threadState === "locked";
                return (
                  <ThreadProvider
                    value={{ community: course, thread: question, user: me, member, locked }}
                  >
                    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
                      <Breadcrumbs
                        items={[
                          { label: course.code, href: routes.community(course.code) },
                          { label: question.title },
                        ]}
                      />
                      <QuestionCard />
                      {question.threadState === "closed" && (
                        <InlineAlert tone="info">
                          This question is closed and is not accepting answers.
                        </InlineAlert>
                      )}
                      {locked && (
                        <InlineAlert tone="warning">
                          This thread is locked. Nothing in it can be changed.
                        </InlineAlert>
                      )}
                      <section aria-labelledby="answers" className="flex flex-col gap-4">
                        <h2 id="answers" className="text-h2">
                          {question.answerCount} {question.answerCount === 1 ? "answer" : "answers"}
                        </h2>
                        {question.answers.length === 0 ? (
                          <p className="text-body text-content-secondary">
                            No answers yet.
                            {member && question.threadState === "open"
                              ? " Be the first to help."
                              : ""}
                          </p>
                        ) : (
                          <ul className="flex flex-col gap-4">
                            {question.answers.map((answer) => (
                              <AnswerCard key={answer.id} answer={answer} />
                            ))}
                          </ul>
                        )}
                      </section>
                      {member && question.threadState === "open" && <AnswerForm />}
                      {!member && course.status === "active" && (
                        <EmptyState
                          icon={Lock}
                          title={`Join ${course.code} to answer`}
                          description="Only members can answer, comment and vote."
                          action={<JoinButton community={course} />}
                        />
                      )}
                    </div>
                  </ThreadProvider>
                );
              }}
            </QueryBoundary>
          )}
        </QueryBoundary>
      )}
    </QueryBoundary>
  );
}
