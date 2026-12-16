"use client";

import type { LucideIcon } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import type { ReactElement, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type MenuItem = {
  label: string;
  icon?: LucideIcon;
  onSelect: () => void;
  destructive?: boolean;
  disabled?: boolean;
};

export type MenuProps = {
  trigger: ReactElement;
  items: MenuItem[];
  align?: "start" | "end";
  /** Non-interactive text above the items, such as who is signed in. */
  header?: ReactNode;
};

export function Menu({ trigger, items, header, align = "end" }: MenuProps) {
  // Not modal: a modal menu hides the page from screen readers while its controls stay focusable.
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          sideOffset={4}
          collisionPadding={16}
          className="z-50 min-w-max max-w-xs rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md"
        >
          {header && (
            <DropdownMenu.Label className="border-b border-border-divider px-4 py-2 text-body-sm">
              {header}
            </DropdownMenu.Label>
          )}
          {items.map(({ label, icon: Icon, onSelect, destructive, disabled }) => (
            <DropdownMenu.Item
              key={label}
              onSelect={onSelect}
              disabled={disabled}
              className={cn(
                "flex min-h-touch cursor-pointer select-none items-center gap-2 rounded-sm px-3 text-body-sm focus:bg-accent focus:outline-none",
                destructive && "text-destructive",
                disabled && "cursor-not-allowed opacity-50",
              )}
            >
              {Icon && <Icon aria-hidden="true" className="size-4" />}
              {label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
