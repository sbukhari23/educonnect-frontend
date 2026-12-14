"use client";

import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react";
import { useId } from "react";

import { cn } from "@/lib/cn";

import { focusRing } from "./styles";

export type Vote = 1 | 0 | -1;

export type VoteControlProps = {
  score: number;
  /** The current user's vote. */
  vote: Vote;
  onVote: (next: Vote) => void;
  /** Why voting is off, e.g. "You cannot vote on your own answer." */
  disabledReason?: string;
  /** What is being voted on, for the group's accessible name. */
  subject?: string;
  className?: string;
};

export function VoteControl({
  score,
  vote,
  onVote,
  disabledReason,
  subject = "answer",
  className,
}: VoteControlProps) {
  const reasonId = useId();
  const disabled = Boolean(disabledReason);

  function button(value: 1 | -1, label: string, Icon: LucideIcon) {
    const pressed = vote === value;
    return (
      <button
        type="button"
        aria-label={label}
        aria-pressed={pressed}
        // aria-disabled keeps the button focusable, so the reason can be read.
        aria-disabled={disabled || undefined}
        aria-describedby={disabled ? reasonId : undefined}
        title={disabledReason ?? label}
        // Pressing the current vote removes it; pressing the other one switches.
        onClick={() => !disabled && onVote(pressed ? 0 : value)}
        className={cn(
          "inline-flex size-12 items-center justify-center rounded-control border border-transparent",
          pressed && "border-primary-600 bg-tint-primary text-primary-600",
          disabled ? "cursor-not-allowed opacity-50" : "hover:bg-overlay-hover",
          focusRing,
        )}
      >
        <Icon aria-hidden="true" className="size-6" />
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`Vote on this ${subject}`}
      className={cn("flex w-12 flex-col items-center gap-2", className)}
    >
      {button(1, "Upvote", ArrowUp)}
      <p role="status" aria-atomic="true" className="text-h3">
        <span className="sr-only">Score: </span>
        {score}
      </p>
      {button(-1, "Downvote", ArrowDown)}
      {disabled && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
    </div>
  );
}
