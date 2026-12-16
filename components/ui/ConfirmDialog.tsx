"use client";

import { AlertDialog } from "radix-ui";
import { type ReactElement, type ReactNode, type RefObject, useState } from "react";

import { Button } from "./Button";
import { dialogClasses, scrimClasses } from "./Dialog";
import { InlineAlert } from "./InlineAlert";

export type ConfirmDialogProps = {
  trigger?: ReactElement;
  /** Controls the dialog from outside, such as from a menu item. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Where focus goes on close when there is no trigger. */
  returnFocusRef?: RefObject<HTMLElement | null>;
  /** Name the object and the action, e.g. "Leave CS-212?". */
  title: string;
  /** Say what happens next. */
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  /** The dialog stays open while this runs, and shows the message if it throws. */
  onConfirm: () => void | Promise<void>;
};

export function ConfirmDialog({
  trigger,
  open: controlledOpen,
  onOpenChange,
  returnFocusRef,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  destructive = true,
  onConfirm,
}: ConfirmDialogProps) {
  const [ownOpen, setOwnOpen] = useState(false);
  const open = controlledOpen ?? ownOpen;
  const setOpen = (next: boolean) => {
    setOwnOpen(next);
    onOpenChange?.(next);
  };
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  function handleOpenChange(next: boolean) {
    if (busy) return;
    setError(undefined);
    setOpen(next);
  }

  async function handleConfirm() {
    setBusy(true);
    setError(undefined);
    try {
      await onConfirm();
      setOpen(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AlertDialog.Root open={open} onOpenChange={handleOpenChange}>
      {trigger && <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>}
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={scrimClasses} />
        <AlertDialog.Content
          className={dialogClasses}
          onCloseAutoFocus={(event) => {
            if (!returnFocusRef) return;
            event.preventDefault();
            returnFocusRef.current?.focus();
          }}
        >
          <AlertDialog.Title className="text-h2">{title}</AlertDialog.Title>
          <AlertDialog.Description className="text-body">{description}</AlertDialog.Description>
          {error && <InlineAlert tone="danger">{error}</InlineAlert>}
          <div className="flex flex-col-reverse gap-3 md:flex-row md:justify-end">
            <AlertDialog.Cancel asChild>
              <Button variant="secondary" disabled={busy}>
                {cancelLabel}
              </Button>
            </AlertDialog.Cancel>
            <Button
              variant={destructive ? "danger" : "primary"}
              loading={busy}
              onClick={handleConfirm}
            >
              {confirmLabel}
            </Button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
