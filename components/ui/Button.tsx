"use client";

import type { ComponentProps, MouseEvent } from "react";

import { cn } from "@/lib/cn";

import { type ButtonVariants, buttonVariants } from "./button-variants";
import { Spinner } from "./Spinner";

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
      {loading && <Spinner />}
      {children}
    </button>
  );
}
