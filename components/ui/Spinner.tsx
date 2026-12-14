import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/cn";

/** Pass `label` to announce it; leave it out when the surrounding control already says so. */
export function Spinner({ label, className }: { label?: string; className?: string }) {
  const icon = (
    <LoaderCircle
      aria-hidden="true"
      className={cn("size-4 animate-spin motion-reduce:animate-none", className)}
    />
  );
  if (!label) return icon;
  return (
    <span role="status" className="inline-flex items-center gap-2 text-body-sm">
      {icon}
      {label}
    </span>
  );
}
