import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export type CardProps = ComponentProps<"div"> & { as?: "div" | "article" | "section" | "li" };

export function Card({ as = "div", className, ...props }: CardProps) {
  // The tags share the same attributes, so one prop type is enough.
  const Tag = as as "div";
  return (
    <Tag
      className={cn(
        "rounded-lg border border-border bg-card p-4 text-card-foreground shadow-sm",
        className,
      )}
      {...props}
    />
  );
}
