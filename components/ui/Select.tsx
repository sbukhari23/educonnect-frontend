import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

import { controlClasses, type FieldProps, FieldShell, invalidClasses, useFieldIds } from "./Field";
import { focusRing } from "./styles";

export type SelectProps = ComponentProps<"select"> &
  FieldProps & {
    options: readonly { value: string; label: string; disabled?: boolean }[];
    /** Text of the empty first option. */
    placeholder?: string;
  };

/** Native select: best keyboard, screen reader and mobile behaviour. */
export function Select({
  label,
  hint,
  error,
  id,
  required,
  className,
  options,
  placeholder,
  ...props
}: SelectProps) {
  const { controlId, hintId, errorId, describedBy } = useFieldIds(id, { hint, error });
  return (
    <FieldShell {...{ controlId, hintId, errorId, label, hint, error, required }}>
      <select
        id={controlId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy()}
        className={cn(controlClasses, focusRing, error && invalidClasses, className)}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
