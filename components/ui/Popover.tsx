"use client";

import { Popover as RadixPopover } from "radix-ui";
import type { ReactElement, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type PopoverProps = {
  trigger: ReactElement;
  /** Accessible name of the panel. */
  label: string;
  children: ReactNode;
  align?: "start" | "center" | "end";
  className?: string;
};

export function Popover({ trigger, label, children, align = "start", className }: PopoverProps) {
  return (
    <RadixPopover.Root>
      <RadixPopover.Trigger asChild>{trigger}</RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content
          aria-label={label}
          align={align}
          sideOffset={4}
          collisionPadding={16}
          className={cn(
            "z-50 max-w-xs rounded-control border border-border-divider bg-surface p-4 text-body-sm text-content-primary shadow-lg",
            className,
          )}
        >
          {children}
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
}
