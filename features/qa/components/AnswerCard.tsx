"use client";

import { CircleCheck } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Markdown } from "@/components/ui/Markdown";
import { StatusChip } from "@/components/ui/StatusChip";
import { useToast } from "@/components/ui/Toast";
import { VoteControl } from "@/components/ui/VoteControl";
import { userMessage } from "@/lib/api/errors";
import type { Answer } from "@/lib/api/types";
import { cn } from "@/lib/cn";

import { useAcceptAnswer, useDeleteAnswer, useEditAnswer, useVote } from "../api";
import { Comments } from "./Comments";
import { PostActions } from "./PostActions";
import { PostEditor } from "./PostEditor";
import { PostKind } from "./PostKind";
import { PostMeta } from "./PostMeta";
import { useThreadView } from "./ThreadContext";

export function AnswerCard({ answer }: { answer: Answer }) {
  const { community, thread, user, member, locked } = useThreadView();
  const vote = useVote(community.id, thread.id);
  const accept = useAcceptAnswer(community.id, thread.id);
  const edit = useEditAnswer(community.id, thread.id);
  const remove = useDeleteAnswer(community.id, thread.id);
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const own = answer.author.id === user.id;
  const isQuestionAuthor = thread.author.id === user.id;

  const fail = (title: string) => (error: unknown) =>
    toast({ title, description: userMessage(error), tone: "danger" });

  const voteBlock = own
    ? "You cannot vote on your own answer."
    : !member
      ? `Join ${community.code} to vote.`
      : undefined;

  return (
    <Card
      as="li"
      id={`answer-${answer.id}`}
      className={cn("flex gap-4", answer.isAccepted && "border-2 border-success")}
    >
      <VoteControl
        score={answer.voteScore}
        vote={answer.userVote ?? 0}
        disabledReason={voteBlock}
        onVote={(value) =>
          vote.mutate({ answerId: answer.id, value }, { onError: fail("Could not save your vote") })
        }
      />
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-h-touch flex-wrap items-center gap-2">
            <PostKind kind="answer" />
            {answer.isAccepted && (
              <StatusChip status="accepted" size="lg" className="bg-tint-success" />
            )}
          </div>
          {own && !editing && (
            <PostActions
              subject="answer"
              onEdit={locked ? undefined : () => setEditing(true)}
              onDelete={async () => {
                try {
                  await remove.mutateAsync(answer.id);
                } catch (error) {
                  fail("Could not delete")(error);
                }
              }}
              deleteDescription="The answer and its comments will no longer be shown. This cannot be undone."
            />
          )}
        </div>
        {editing ? (
          <PostEditor
            label="Edit your answer"
            submitLabel="Save answer"
            initialBody={answer.body}
            onCancel={() => setEditing(false)}
            onSave={async ({ body }) => {
              await edit.mutateAsync({ id: answer.id, body });
              setEditing(false);
            }}
          />
        ) : (
          <>
            <Markdown>{answer.body}</Markdown>
            <PostMeta
              verb="answered"
              author={answer.author}
              createdAt={answer.createdAt}
              isEdited={answer.isEdited}
              suffix={own ? "you" : undefined}
            />
            {isQuestionAuthor && !locked && (
              <div>
                <Button
                  variant="secondary"
                  loading={accept.isPending}
                  onClick={() =>
                    accept.mutate(answer.isAccepted ? null : answer.id, {
                      onError: fail("Could not change the accepted answer"),
                    })
                  }
                >
                  <CircleCheck aria-hidden="true" className="size-4" />
                  {answer.isAccepted ? "Remove accepted mark" : "Accept this answer"}
                </Button>
              </div>
            )}
          </>
        )}
        <Comments comments={answer.comments} answerId={answer.id} />
      </div>
    </Card>
  );
}
