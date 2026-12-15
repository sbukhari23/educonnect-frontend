"use client";

import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

type Props = {
  /** Names the post in labels, for example "answer". */
  subject: string;
  onEdit?: () => void;
  onDelete?: () => Promise<void>;
  deleteDescription: string;
  extra?: ReactNode;
};

/** Edit and Delete for a post the user wrote. Delete asks first. */
export function PostActions({ subject, onEdit, onDelete, deleteDescription, extra }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {onEdit && (
        <Button variant="ghost" aria-label={`Edit this ${subject}`} onClick={onEdit}>
          Edit
        </Button>
      )}
      {onDelete && (
        <ConfirmDialog
          trigger={
            <Button variant="ghost" aria-label={`Delete this ${subject}`}>
              Delete
            </Button>
          }
          title={`Delete this ${subject}?`}
          description={deleteDescription}
          confirmLabel="Delete"
          onConfirm={onDelete}
        />
      )}
      {extra}
    </div>
  );
}
