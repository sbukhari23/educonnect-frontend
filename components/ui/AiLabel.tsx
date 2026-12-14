import { Sparkles, TextSearch } from "lucide-react";

import { cn } from "@/lib/cn";

const kinds = {
  generated: { label: "AI-generated", icon: Sparkles, color: "border-ai text-ai" },
  ranked: { label: "AI-ranked", icon: Sparkles, color: "border-ai text-ai" },
  keyword: {
    label: "Keyword results",
    icon: TextSearch,
    color: "border-border-control text-content-secondary",
  },
} as const;

/** Labels anything AI-derived, and says when search fell back to keywords. */
export function AiLabel({
  kind = "generated",
  className,
}: {
  kind?: keyof typeof kinds;
  className?: string;
}) {
  const { label, icon: Icon, color } = kinds[kind];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border bg-surface px-2 py-1 text-caption font-semibold",
        color,
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3" />
      {label}
    </span>
  );
}
