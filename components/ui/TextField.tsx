import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { controlClasses, type FieldProps, FieldShell, invalidClasses, useFieldIds } from "./Field";
import { focusRing } from "./styles";

export type TextFieldProps = ComponentProps<"input"> & FieldProps;

export function TextField({
  label,
  hint,
  error,
  id,
  required,
  className,
  ...props
}: TextFieldProps) {
  const { controlId, hintId, errorId, describedBy } = useFieldIds(id, { hint, error });
  return (
    <FieldShell {...{ controlId, hintId, errorId, label, hint, error, required }}>
      <input
        id={controlId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy()}
        className={cn(controlClasses, focusRing, error && invalidClasses, className)}
        {...props}
      />
    </FieldShell>
  );
}
