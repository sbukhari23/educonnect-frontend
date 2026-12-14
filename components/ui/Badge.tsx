import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type BadgeProps = {
  children: ReactNode;
  /** What the badge means, for screen readers, for example "unread messages". */
  label?: string;
  className?: string;
};

/** Small count or short word, as in navigation. */
export function Badge({ children, label, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-w-6 items-center justify-center rounded-full bg-primary-600 px-2 text-caption font-semibold text-content-on-primary",
        className,
      )}
    >
      {children}
      {label && <span className="sr-only"> {label}</span>}
    </span>
  );
}
