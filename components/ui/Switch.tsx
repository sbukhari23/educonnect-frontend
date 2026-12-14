import { type ComponentProps, useId } from "react";

import { cn } from "@/lib/cn";

export type SwitchProps = Omit<ComponentProps<"input">, "type" | "role"> & { label: string };

/** A native checkbox with the switch role. The state is shown by thumb position, not colour alone. */
export function Switch({ label, id, className, ...props }: SwitchProps) {
  const generated = useId();
  const controlId = id ?? generated;
  return (
    <label
      htmlFor={controlId}
      className={cn("flex min-h-12 cursor-pointer items-center justify-between gap-3", className)}
    >
      <span className="text-body">{label}</span>
      <span className="relative inline-flex shrink-0">
        <input type="checkbox" role="switch" id={controlId} className="peer sr-only" {...props} />
        <span
          aria-hidden="true"
          className="h-6 w-12 rounded-full bg-border-control peer-checked:bg-primary-600 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-600 peer-disabled:opacity-50"
        />
        <span
          aria-hidden="true"
          className="absolute left-1 top-1 size-4 rounded-full bg-surface transition-transform peer-checked:translate-x-6 motion-reduce:transition-none"
        />
      </span>
    </label>
  );
}
