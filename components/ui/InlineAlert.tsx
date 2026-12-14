import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { type Tone, tones } from "./tones";

export type InlineAlertProps = {
  tone?: Tone;
  title?: string;
  children: ReactNode;
  className?: string;
};

/** Message inside the page. Errors are announced at once; the rest politely. */
export function InlineAlert({ tone = "info", title, children, className }: InlineAlertProps) {
  const { icon: Icon, label, text, border, tint } = tones[tone];
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn("flex items-start gap-3 rounded-control border p-3", border, tint, className)}
    >
      <Icon aria-hidden="true" className={cn("mt-1 size-4 shrink-0", text)} />
      <div className="min-w-0 text-body-sm">
        <span className="sr-only">{label}: </span>
        {title && <p className="font-semibold">{title}</p>}
        {children}
      </div>
    </div>
  );
}
