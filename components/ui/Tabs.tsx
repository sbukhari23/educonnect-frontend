"use client";

import { Tabs as RadixTabs } from "radix-ui";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { focusRing } from "./styles";

export type TabsProps = {
  /** Accessible name of the tab list. */
  label: string;
  tabs: { value: string; label: string; content: ReactNode }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

export function Tabs({ label, tabs, value, defaultValue, onValueChange }: TabsProps) {
  return (
    <RadixTabs.Root
      value={value}
      defaultValue={defaultValue ?? (value === undefined ? tabs[0]?.value : undefined)}
      onValueChange={onValueChange}
    >
      <RadixTabs.List
        aria-label={label}
        className="flex overflow-x-auto border-b border-border-divider"
      >
        {tabs.map((tab) => (
          <RadixTabs.Trigger
            key={tab.value}
            value={tab.value}
            className={cn(
              "min-h-12 min-w-12 shrink-0 border-b-2 border-transparent px-4 text-body-sm text-content-secondary hover:bg-overlay-hover aria-selected:border-primary-600 aria-selected:font-semibold aria-selected:text-primary-600",
              focusRing,
              "focus-visible:-outline-offset-2",
            )}
          >
            {tab.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {tabs.map((tab) => (
        <RadixTabs.Content key={tab.value} value={tab.value} className={cn("pt-4", focusRing)}>
          {tab.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
