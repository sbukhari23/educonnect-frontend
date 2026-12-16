import { CircleHelp, MessageSquareReply } from "lucide-react";

import { cn } from "@/lib/cn";

const kinds = {
  question: { label: "Question", icon: CircleHelp, color: "bg-tint-primary" },
  answer: { label: "Answer", icon: MessageSquareReply, color: "bg-canvas" },
};

/** Says in words whether a block is the question or an answer. */
export function PostKind({ kind }: { kind: keyof typeof kinds }) {
  const { label, icon: Icon, color } = kinds[kind];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border border-border px-2 py-1 text-body-sm font-semibold",
        color,
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
      {label}
    </span>
  );
}
