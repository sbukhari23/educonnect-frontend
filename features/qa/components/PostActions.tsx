"use client";

import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import { useRef, useState } from "react";

import { ConfirmDialog, type ConfirmDialogProps } from "@/components/ui/ConfirmDialog";
import { IconButton } from "@/components/ui/IconButton";
import { Menu, type MenuItem } from "@/components/ui/Menu";

type Confirm = Pick<
  ConfirmDialogProps,
  "title" | "description" | "confirmLabel" | "destructive" | "onConfirm"
>;

/** A menu entry that either runs at once or asks first. */
export type PostAction = Omit<MenuItem, "onSelect"> &
  ({ onSelect: () => void; confirm?: never } | { confirm: Confirm; onSelect?: never });

type Props = {
  /** Names the post in labels, for example "answer". */
  subject: string;
  onEdit?: () => void;
  onDelete?: () => Promise<void>;
  deleteDescription: string;
  extra?: PostAction[];
};

/** The three-dot menu of a post: edit, delete and any other rare action. */
export function PostActions({ subject, onEdit, onDelete, deleteDescription, extra = [] }: Props) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [asking, setAsking] = useState<Confirm>();

  const actions: PostAction[] = [
    ...(onEdit ? [{ label: "Edit", icon: Pencil, onSelect: onEdit }] : []),
    ...extra,
    ...(onDelete
      ? [
          {
            label: "Delete",
            icon: Trash2,
            destructive: true,
            confirm: {
              title: `Delete this ${subject}?`,
              description: deleteDescription,
              confirmLabel: "Delete",
              onConfirm: onDelete,
            },
          },
        ]
      : []),
  ];
  if (actions.length === 0) return null;

  return (
    <>
      <Menu
        trigger={
          <IconButton ref={triggerRef} label={`More actions for this ${subject}`} icon={Ellipsis} />
        }
        items={actions.map(({ confirm, onSelect, ...item }) => ({
          ...item,
          onSelect: confirm ? () => setAsking(confirm) : onSelect!,
        }))}
      />
      {asking && (
        <ConfirmDialog
          {...asking}
          open
          onOpenChange={(open) => !open && setAsking(undefined)}
          returnFocusRef={triggerRef}
        />
      )}
    </>
  );
}
