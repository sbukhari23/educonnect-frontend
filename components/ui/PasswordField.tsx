"use client";

import { Eye, EyeOff } from "lucide-react";
import { type ChangeEvent, type ComponentProps, useState } from "react";

import { cn } from "@/lib/cn";
import { PASSWORD_MIN_LENGTH } from "@/lib/limits";

import { controlClasses, type FieldProps, FieldShell, invalidClasses, useFieldIds } from "./Field";
import { IconButton } from "./IconButton";
import { focusRing } from "./styles";

export type PasswordFieldProps = Omit<ComponentProps<"input">, "type"> &
  FieldProps & { showStrength?: boolean };

const strengthLabels = ["Too short", "Weak", "Fair", "Good", "Strong"] as const;

/** A guide for the user only. The server decides what it accepts. */
export function passwordStrength(value: string) {
  if (value.length < PASSWORD_MIN_LENGTH) return 0;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((re) => re.test(value)).length;
  return Math.min(4, Math.max(1, kinds + (value.length >= 12 ? 1 : 0) - 1));
}

export function PasswordField({
  label,
  hint,
  error,
  id,
  required,
  className,
  showStrength = false,
  onChange,
  disabled,
  ...props
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState(String(props.defaultValue ?? ""));
  const value = props.value === undefined ? typed : String(props.value);
  const { controlId, hintId, errorId, describedBy } = useFieldIds(id, { hint, error });
  const strengthId = showStrength && value ? `${controlId}-strength` : undefined;
  const score = passwordStrength(value);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setTyped(event.target.value);
    onChange?.(event);
  }

  return (
    <FieldShell {...{ controlId, hintId, errorId, label, hint, error, required }}>
      <div className="flex gap-1">
        <input
          id={controlId}
          type={visible ? "text" : "password"}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(strengthId)}
          className={cn(controlClasses, focusRing, error && invalidClasses, className)}
          onChange={handleChange}
          {...props}
        />
        <IconButton
          label={visible ? "Hide password" : "Show password"}
          icon={visible ? EyeOff : Eye}
          aria-controls={controlId}
          disabled={disabled}
          onClick={() => setVisible(!visible)}
        />
      </div>
      {strengthId && (
        <div className="flex flex-col gap-1">
          <div aria-hidden="true" className="flex gap-1">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={cn(
                  "h-1 flex-1 rounded-full",
                  step > score ? "bg-border-divider" : score > 2 ? "bg-success" : "bg-warning",
                )}
              />
            ))}
          </div>
          <p id={strengthId} role="status" className="text-caption text-content-secondary">
            Password strength: {strengthLabels[score]}
          </p>
        </div>
      )}
    </FieldShell>
  );
}
