import { Sparkles, X } from "lucide-react";

import { cn } from "@/lib/cn";

import { focusRing } from "./styles";

export type TagProps = {
  children: string;
  /** Marks a tag suggested by AI. */
  ai?: boolean;
  onRemove?: () => void;
  className?: string;
};

export function Tag({ children, ai, onRemove, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border-control bg-surface px-3 py-1 text-body-sm",
        ai && "border-ai",
        onRemove && "py-0 pr-0",
        className,
      )}
    >
      {ai && (
        <>
          <Sparkles aria-hidden="true" className="size-3 text-ai" />
          <span className="sr-only">AI-suggested: </span>
        </>
      )}
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={`Remove ${children}`}
          onClick={onRemove}
          className={cn(
            "inline-flex size-12 items-center justify-center rounded-full hover:bg-overlay-hover",
            focusRing,
          )}
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </span>
  );
}
