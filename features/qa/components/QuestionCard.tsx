"use client";

import { CircleSlash, Lock, LockOpen, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Card } from "@/components/ui/Card";
import { Markdown } from "@/components/ui/Markdown";
import { StatusChip } from "@/components/ui/StatusChip";
import { useToast } from "@/components/ui/Toast";
import { userMessage } from "@/lib/api/errors";
import { routes } from "@/lib/routes";

import { useDeleteQuestion, useEditQuestion, useSetThreadState } from "../api";
import { Comments } from "./Comments";
import { type PostAction, PostActions } from "./PostActions";
import { PostEditor } from "./PostEditor";
import { PostKind } from "./PostKind";
import { PostMeta } from "./PostMeta";
import { useThreadView } from "./ThreadContext";

/** Close, reopen, lock and unlock. Authors may close and reopen; administrators may also lock. */
function useStateActions(): PostAction[] {
  const { community, thread, user, locked } = useThreadView();
  const setState = useSetThreadState(community.id, thread.id);
  const toast = useToast();
  const isAuthor = thread.author.id === user.id;
  const isAdmin = user.role === "admin";
  const change = (state: "open" | "closed" | "locked", done: string) => async () => {
    try {
      await setState.mutateAsync(state);
      toast({ title: done, tone: "success" });
    } catch (error) {
      toast({
        title: "Could not change the question",
        description: userMessage(error),
        tone: "danger",
      });
    }
  };

  if (locked) {
    return isAdmin
      ? [{ label: "Unlock thread", icon: LockOpen, onSelect: change("open", "Thread unlocked") }]
      : [];
  }
  const actions: PostAction[] = [];
  if (isAuthor || isAdmin) {
    actions.push(
      thread.threadState === "open"
        ? {
            label: "Close question",
            icon: CircleSlash,
            confirm: {
              title: "Close this question?",
              description: "People can no longer post answers. You can reopen it later.",
              confirmLabel: "Close question",
              destructive: false,
              onConfirm: change("closed", "Question closed"),
            },
          }
        : {
            label: "Reopen question",
            icon: RotateCcw,
            onSelect: change("open", "Question reopened"),
          },
    );
  }
  if (isAdmin) {
    actions.push({
      label: "Lock thread",
      icon: Lock,
      confirm: {
        title: "Lock this thread?",
        description:
          "No one can add or change anything in it. Only an administrator can unlock it.",
        confirmLabel: "Lock thread",
        onConfirm: change("locked", "Thread locked"),
      },
    });
  }
  return actions;
}

export function QuestionCard() {
  const { community, thread, user, locked } = useThreadView();
  const router = useRouter();
  const toast = useToast();
  const edit = useEditQuestion(community.id, thread.id);
  const remove = useDeleteQuestion(community.id, thread.id);
  const [editing, setEditing] = useState(false);
  const own = thread.author.id === user.id;
  const stateActions = useStateActions();

  return (
    <article className="flex flex-col gap-3">
      {editing ? (
        <PostEditor
          label="Details"
          submitLabel="Save question"
          initialTitle={thread.title}
          initialBody={thread.body}
          onCancel={() => setEditing(false)}
          onSave={async (value) => {
            await edit.mutateAsync(value);
            setEditing(false);
          }}
        />
      ) : (
        <>
          <h1 className="text-h1">{thread.title}</h1>
          <Card className="flex flex-col gap-3 border-l-4 border-l-primary">
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-h-touch flex-wrap items-center gap-2">
                <PostKind kind="question" />
                {thread.threadState !== "open" && (
                  <StatusChip status={thread.threadState} size="lg" />
                )}
              </div>
              <PostActions
                subject="question"
                onEdit={own && !locked ? () => setEditing(true) : undefined}
                onDelete={
                  own
                    ? async () => {
                        try {
                          await remove.mutateAsync();
                          toast({ title: "Question deleted", tone: "success" });
                          router.replace(routes.community(community.code));
                        } catch (error) {
                          toast({
                            title: "Could not delete",
                            description: userMessage(error),
                            tone: "danger",
                          });
                        }
                      }
                    : undefined
                }
                deleteDescription="The question and its answers will no longer be shown. This cannot be undone."
                extra={stateActions}
              />
            </div>
            <Markdown>{thread.body}</Markdown>
            <PostMeta
              verb="asked"
              author={thread.author}
              createdAt={thread.createdAt}
              isEdited={thread.isEdited}
              suffix={own ? "you" : undefined}
            />
          </Card>
        </>
      )}
      <Comments comments={thread.comments} />
    </article>
  );
}
