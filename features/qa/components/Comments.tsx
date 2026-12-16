"use client";

import { MessageCircle, MessageCirclePlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Markdown } from "@/components/ui/Markdown";
import { useToast } from "@/components/ui/Toast";
import { userMessage } from "@/lib/api/errors";
import type { Comment } from "@/lib/api/types";
import { cn } from "@/lib/cn";

import { useDeleteComment, useEditComment, usePostComment } from "../api";
import { PostActions } from "./PostActions";
import { PostEditor } from "./PostEditor";
import { PostMeta } from "./PostMeta";
import { useThreadView } from "./ThreadContext";

function CommentItem({ comment }: { comment: Comment }) {
  const { community, thread, user, locked } = useThreadView();
  const edit = useEditComment(community.id, thread.id);
  const remove = useDeleteComment(community.id, thread.id);
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const own = comment.author.id === user.id;

  return (
    <li className="flex flex-col gap-1 rounded-md bg-canvas p-3">
      {editing ? (
        <PostEditor
          compact
          focusOnOpen
          label="Edit your comment"
          submitLabel="Save comment"
          initialBody={comment.body}
          onCancel={() => setEditing(false)}
          onSave={async ({ body }) => {
            await edit.mutateAsync({ id: comment.id, body });
            setEditing(false);
          }}
        />
      ) : (
        <>
          <div className="flex items-center justify-between gap-2">
            <PostMeta
              verb="commented"
              author={comment.author}
              createdAt={comment.createdAt}
              isEdited={comment.isEdited}
              suffix={own ? "you" : undefined}
            />
            {own && (
              <PostActions
                subject="comment"
                onEdit={locked ? undefined : () => setEditing(true)}
                onDelete={async () => {
                  try {
                    await remove.mutateAsync(comment.id);
                  } catch (error) {
                    toast({
                      title: "Could not delete",
                      description: userMessage(error),
                      tone: "danger",
                    });
                  }
                }}
                deleteDescription="This cannot be undone."
              />
            )}
          </div>
          <Markdown className="text-body-sm">{comment.body}</Markdown>
        </>
      )}
    </li>
  );
}

/** Comments on the question, or on one answer when `answerId` is given. */
export function Comments({ comments, answerId }: { comments: Comment[]; answerId?: string }) {
  const { community, thread, member, locked } = useThreadView();
  const post = usePostComment(community.id, thread.id);
  const [adding, setAdding] = useState(false);
  const label = answerId ? "this answer" : "this question";

  const canAdd = member && !locked;
  if (comments.length === 0 && !canAdd) return null;

  return (
    <div
      className={cn(
        "ml-3 flex flex-col gap-2 pl-3",
        comments.length > 0 && "border-l-4 border-border",
      )}
    >
      {comments.length > 0 && (
        <p className="flex items-center gap-1 text-body-sm font-semibold text-content-secondary">
          <MessageCircle aria-hidden="true" className="size-4" />
          {comments.length} {comments.length === 1 ? "comment" : "comments"} on {label}
        </p>
      )}
      {comments.length > 0 && (
        <ul aria-label={`Comments on ${label}`} className="flex flex-col gap-2">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </ul>
      )}
      {member && !locked && !adding && (
        <div>
          <Button
            variant="secondary"
            size="sm"
            aria-label={`Add a comment on ${label}`}
            onClick={() => setAdding(true)}
          >
            <MessageCirclePlus aria-hidden="true" className="size-4" />
            Add a comment
          </Button>
        </div>
      )}
      {adding && (
        <PostEditor
          compact
          focusOnOpen
          label={`Your comment on ${label}`}
          submitLabel="Post comment"
          onCancel={() => setAdding(false)}
          onSave={async ({ body }) => {
            await post.mutateAsync({ body, answerId });
            setAdding(false);
          }}
        />
      )}
    </div>
  );
}
