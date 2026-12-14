import { type ComponentProps, useId } from "react";

import { cn } from "@/lib/cn";

import { FieldError, Requirement } from "./Field";
import { focusRing } from "./styles";

export type RadioGroupProps = Omit<
  ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "checked"
> & {
  legend: string;
  name: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  value?: string;
  defaultValue?: string;
  error?: string;
};

export function RadioGroup({
  legend,
  options,
  value,
  defaultValue,
  error,
  required,
  className,
  disabled,
  ...props
}: RadioGroupProps) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;
  return (
    <fieldset className={cn("flex flex-col gap-1", className)} aria-describedby={errorId}>
      <legend className="text-h3">
        {legend}
        <Requirement required={required} />
      </legend>
      {options.map((option) => (
        <label key={option.value} className="flex min-h-12 items-center gap-3 text-body">
          <input
            type="radio"
            value={option.value}
            required={required}
            disabled={disabled || option.disabled}
            checked={value === undefined ? undefined : value === option.value}
            defaultChecked={defaultValue === undefined ? undefined : defaultValue === option.value}
            className={cn("size-6 shrink-0 accent-primary-600", focusRing)}
            {...props}
          />
          <span>{option.label}</span>
        </label>
      ))}
      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}
