import NextLink from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { focusRing } from "./styles";

export type LinkProps = ComponentProps<typeof NextLink> & {
  /**
   * `standalone` links sit on their own line and get a full-size target.
   * `button` drops the link styling; pass `buttonVariants()` as the class.
   */
  variant?: "inline" | "standalone" | "button";
};

export function Link({ variant = "inline", className, ...props }: LinkProps) {
  return (
    <NextLink
      className={cn(
        variant !== "button" &&
          "rounded-input text-primary-600 underline underline-offset-2 hover:text-primary-700",
        variant === "standalone" && "inline-flex min-h-12 min-w-12 items-center gap-2",
        focusRing,
        className,
      )}
      {...props}
    />
  );
}
