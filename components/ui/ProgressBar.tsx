import { Progress } from "radix-ui";

import { cn } from "@/lib/cn";

export type ProgressBarProps = {
  label: string;
  /** 0 to 100. Leave out while the amount left is unknown. */
  value?: number;
  className?: string;
};

export function ProgressBar({ label, value, className }: ProgressBarProps) {
  const percent = value === undefined ? null : Math.round(Math.min(100, Math.max(0, value)));
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex justify-between gap-3 text-caption text-content-secondary">
        <span>{label}</span>
        {percent !== null && <span aria-hidden="true">{percent}%</span>}
      </div>
      <Progress.Root
        value={percent}
        aria-label={label}
        className="h-2 overflow-hidden rounded-full bg-border-divider"
      >
        <Progress.Indicator
          className={cn(
            "h-full bg-primary-600 transition-all motion-reduce:transition-none",
            percent === null && "animate-pulse motion-reduce:animate-none",
          )}
          style={{ width: `${percent ?? 100}%` }}
        />
      </Progress.Root>
    </div>
  );
}
