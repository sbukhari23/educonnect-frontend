import { CircleAlert } from "lucide-react";
import { type ReactNode, useId } from "react";

import { cn } from "@/lib/cn";

export type FieldProps = {
  label: string;
  hint?: ReactNode;
  error?: string;
};

export const controlClasses =
  "min-h-12 w-full rounded-input border border-border-control bg-surface px-3 text-body text-content-primary placeholder:text-content-secondary enabled:hover:border-content-primary disabled:cursor-not-allowed disabled:opacity-50";

export const invalidClasses = "border-2 border-danger enabled:hover:border-danger";

/** Ids that tie a control to its hint, error and any extra description. */
export function useFieldIds(id: string | undefined, { hint, error }: Partial<FieldProps>) {
  const generated = useId();
  const controlId = id ?? generated;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = (...extra: (string | undefined)[]) =>
    [errorId, hintId, ...extra].filter(Boolean).join(" ") || undefined;
  return { controlId, hintId, errorId, describedBy };
}

/** Says whether a field is required or optional in words, not with an asterisk. */
export function Requirement({ required }: { required?: boolean }) {
  if (required === undefined) return null;
  return <span className="text-content-secondary">{required ? " (required)" : " (optional)"}</span>;
}

export function FieldError({ id, children }: { id?: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="flex items-start gap-1 text-body-sm text-danger">
      <CircleAlert aria-hidden="true" className="mt-1 size-3 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

type FieldShellProps = FieldProps & {
  controlId: string;
  hintId?: string;
  errorId?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
  /** For a control that is not a form element, such as a rich text box. */
  labelId?: string;
  onLabelClick?: () => void;
};

export function FieldShell({
  controlId,
  hintId,
  errorId,
  label,
  hint,
  error,
  required,
  className,
  children,
  labelId,
  onLabelClick,
}: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {/* The click only moves focus, which keyboard users do with Tab. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <label id={labelId} htmlFor={controlId} onClick={onLabelClick} className="text-body-sm">
        {label}
        <Requirement required={required} />
      </label>
      {children}
      {hint && (
        <p id={hintId} className="text-caption text-content-secondary">
          {hint}
        </p>
      )}
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}
