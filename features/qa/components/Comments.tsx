"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Markdown } from "@/components/ui/Markdown";
import { useToast } from "@/components/ui/Toast";
import { userMessage } from "@/lib/api/errors";
import type { Comment } from "@/lib/api/types";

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
    <li className="flex flex-col gap-1 border-t border-border-divider pt-2">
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
          <Markdown className="text-body-sm">{comment.body}</Markdown>
          <PostMeta
            author={comment.author}
            createdAt={comment.createdAt}
            isEdited={comment.isEdited}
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

  return (
    <div className="flex flex-col gap-2">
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
            variant="ghost"
            aria-label={`Add a comment on ${label}`}
            onClick={() => setAdding(true)}
          >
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
