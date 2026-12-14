import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

import { FieldError, useFieldIds } from "./Field";
import { focusRing } from "./styles";

export type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  label: ReactNode;
  error?: string;
};

export function Checkbox({ label, error, id, className, ...props }: CheckboxProps) {
  const { controlId, errorId, describedBy } = useFieldIds(id, { error });
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={controlId} className="flex min-h-12 items-center gap-3 text-body">
        <input
          type="checkbox"
          id={controlId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy()}
          className={cn("size-6 shrink-0 accent-primary-600", focusRing, className)}
          {...props}
        />
        <span>{label}</span>
      </label>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}
