import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

import { Button, type ButtonProps } from "./Button";

export type IconButtonProps = Omit<
  ButtonProps,
  "children" | "aria-label" | "size" | "fullWidth"
> & {
  /** Accessible name, also shown as a native tooltip. */
  label: string;
  icon: LucideIcon;
};

export function IconButton({
  label,
  icon: Icon,
  variant = "ghost",
  loading,
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      loading={loading}
      aria-label={label}
      title={label}
      className={cn("size-12 px-0", className)}
      {...props}
    >
      {!loading && <Icon aria-hidden="true" className="size-6" />}
    </Button>
  );
}
