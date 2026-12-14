"use client";

import { X } from "lucide-react";
import { Dialog as RadixDialog } from "radix-ui";
import type { ReactElement, ReactNode } from "react";

import { cn } from "@/lib/cn";

import { IconButton } from "./IconButton";

export const scrimClasses = "fixed inset-0 z-40 bg-overlay-scrim";

/** Bottom sheet on phones, centred from 768 px up. */
export const dialogClasses =
  "fixed inset-x-0 bottom-0 z-50 flex max-h-screen flex-col gap-4 overflow-y-auto rounded-t-sheet border border-border-divider bg-surface p-4 shadow-xl md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-full md:max-w-md md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-sheet md:p-6";

export type DialogProps = {
  /** A Button (or other focusable element) that opens the dialog. */
  trigger?: ReactElement;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

export type OverlayShellProps = DialogProps & { contentClasses: string };

export function OverlayShell({
  trigger,
  title,
  description,
  children,
  open,
  onOpenChange,
  className,
  contentClasses,
}: OverlayShellProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <RadixDialog.Trigger asChild>{trigger}</RadixDialog.Trigger>}
      <RadixDialog.Portal>
        <RadixDialog.Overlay className={scrimClasses} />
        <RadixDialog.Content
          className={cn(contentClasses, className)}
          // Without a description, tell Radix there is nothing to point to.
          {...(description ? {} : { "aria-describedby": undefined })}
        >
          <div className="flex items-start justify-between gap-3">
            <RadixDialog.Title className="self-center text-h2">{title}</RadixDialog.Title>
            <RadixDialog.Close asChild>
              <IconButton label="Close" icon={X} />
            </RadixDialog.Close>
          </div>
          {description && (
            <RadixDialog.Description className="text-body-sm text-content-secondary">
              {description}
            </RadixDialog.Description>
          )}
          {children}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

export function Dialog(props: DialogProps) {
  return <OverlayShell {...props} contentClasses={dialogClasses} />;
}
