"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Markdown } from "@/components/ui/Markdown";
import { StatusChip } from "@/components/ui/StatusChip";
import { useToast } from "@/components/ui/Toast";
import { userMessage } from "@/lib/api/errors";
import { routes } from "@/lib/routes";

import { useDeleteQuestion, useEditQuestion, useSetThreadState } from "../api";
import { Comments } from "./Comments";
import { PostActions } from "./PostActions";
import { PostEditor } from "./PostEditor";
import { PostMeta } from "./PostMeta";
import { useThreadView } from "./ThreadContext";

/** Close, reopen, lock and unlock. Authors may close and reopen; administrators may also lock. */
function StateControls() {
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
    return isAdmin ? (
      <Button
        variant="ghost"
        loading={setState.isPending}
        onClick={change("open", "Thread unlocked")}
      >
        Unlock thread
      </Button>
    ) : null;
  }
  return (
    <>
      {(isAuthor || isAdmin) &&
        (thread.threadState === "open" ? (
          <ConfirmDialog
            trigger={<Button variant="ghost">Close question</Button>}
            title="Close this question?"
            description="People can no longer post answers. You can reopen it later."
            confirmLabel="Close question"
            destructive={false}
            onConfirm={change("closed", "Question closed")}
          />
        ) : (
          <Button
            variant="ghost"
            loading={setState.isPending}
            onClick={change("open", "Question reopened")}
          >
            Reopen question
          </Button>
        ))}
      {isAdmin && (
        <ConfirmDialog
          trigger={<Button variant="ghost">Lock thread</Button>}
          title="Lock this thread?"
          description="No one can add or change anything in it. Only an administrator can unlock it."
          confirmLabel="Lock thread"
          onConfirm={change("locked", "Thread locked")}
        />
      )}
    </>
  );
}

export function QuestionCard() {
  const { community, thread, user, locked } = useThreadView();
  const router = useRouter();
  const toast = useToast();
  const edit = useEditQuestion(community.id, thread.id);
  const remove = useDeleteQuestion(community.id, thread.id);
  const [editing, setEditing] = useState(false);
  const own = thread.author.id === user.id;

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
          <PostMeta
            author={thread.author}
            createdAt={thread.createdAt}
            isEdited={thread.isEdited}
            suffix={own ? "you" : undefined}
          />
          {thread.threadState !== "open" && (
            <div>
              <StatusChip status={thread.threadState} />
            </div>
          )}
          <Markdown>{thread.body}</Markdown>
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
            extra={<StateControls />}
          />
        </>
      )}
      <Comments comments={thread.comments} />
    </article>
  );
}
