import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { type Tone, tones } from "./tones";

export type BannerProps = {
  tone?: Tone;
  children: ReactNode;
  /** A Button or Link, for example "Retry". */
  action?: ReactNode;
  className?: string;
};

/** Full-width notice about the whole page: offline, keyword fallback, server waking. */
export function Banner({ tone = "warning", children, action, className }: BannerProps) {
  const { icon: Icon, label, text, border, tint } = tones[tone];
  return (
    <div
      role="status"
      className={cn(
        "flex w-full flex-wrap items-center gap-3 border-b px-4 py-2",
        border,
        tint,
        className,
      )}
    >
      <Icon aria-hidden="true" className={cn("size-4 shrink-0", text)} />
      <p className="min-w-0 flex-1 text-body-sm">
        <span className="sr-only">{label}: </span>
        {children}
      </p>
      {action}
    </div>
  );
}
