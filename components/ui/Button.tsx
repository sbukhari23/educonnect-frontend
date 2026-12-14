"use client";

import { LoaderCircle } from "lucide-react";
import type { ComponentProps, MouseEvent } from "react";

import { cn } from "@/lib/cn";

import { type ButtonVariants, buttonVariants } from "./button-variants";

export type ButtonProps = ComponentProps<"button"> & ButtonVariants & { loading?: boolean };

export function Button({
  variant,
  size,
  fullWidth,
  loading = false,
  className,
  type = "button",
  onClick,
  children,
  ...props
}: ButtonProps) {
  // aria-disabled, not disabled, while loading: the button keeps keyboard focus.
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {loading && (
        <LoaderCircle
          aria-hidden="true"
          className="size-4 animate-spin motion-reduce:animate-none"
        />
      )}
      {children}
    </button>
  );
}
