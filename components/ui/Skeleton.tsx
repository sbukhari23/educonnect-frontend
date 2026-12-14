import { cn } from "@/lib/cn";

/** Placeholder block. Size it with `className`. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block h-4 w-full animate-pulse rounded-input bg-overlay-pressed motion-reduce:animate-none",
        className,
      )}
    />
  );
}

/** Announces one "Loading" message for a whole group of skeletons. */
export function SkeletonList({ rows = 3, label = "Loading" }: { rows?: number; label?: string }) {
  return (
    <div role="status" className="flex flex-col gap-4">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex flex-col gap-2">
          <Skeleton className="w-1/2" />
          <Skeleton />
        </div>
      ))}
    </div>
  );
}
