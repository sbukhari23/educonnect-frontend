"use client";

import { type ChangeEvent, type ComponentProps, type Ref, useCallback, useState } from "react";

import { cn } from "@/lib/cn";

import {
  controlClasses,
  FieldError,
  type FieldProps,
  FieldShell,
  invalidClasses,
  useFieldIds,
} from "./Field";
import { focusRing } from "./styles";

export type TextareaProps = Omit<ComponentProps<"textarea">, "maxLength"> &
  FieldProps & {
    /** Character limit from lib/limits.ts. Shows a counter; text is never cut off silently. */
    limit?: number;
  };

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node);
  else if (ref) ref.current = node;
}

/** Character count that also follows values set through a ref (form libraries, saved drafts). */
export function useLength(
  value: ComponentProps<"textarea">["value"],
  defaultValue: ComponentProps<"textarea">["defaultValue"],
  ref: Ref<HTMLTextAreaElement> | undefined,
) {
  const [typed, setTyped] = useState(String(defaultValue ?? "").length);
  const callbackRef = useCallback(
    (node: HTMLTextAreaElement | null) => {
      assignRef(ref, node);
      if (node) setTyped(node.value.length);
    },
    [ref],
  );
  const length = value === undefined ? typed : String(value).length;
  return { length, setTyped, callbackRef };
}

export function CharacterCount({
  id,
  length,
  limit,
}: {
  id: string;
  length: number;
  limit: number;
}) {
  const over = length - limit;
  const left = limit.toLocaleString("en");
  // Announced only near the limit, so screen readers are not interrupted on every key.
  const announcement =
    over > 0
      ? "Over the character limit"
      : length >= limit * 0.9
        ? "Close to the character limit"
        : "";
  return (
    <>
      <div id={id} className="self-end text-caption text-content-secondary">
        {over > 0 ? (
          <FieldError>{`${over.toLocaleString("en")} characters over the limit of ${left}`}</FieldError>
        ) : (
          `${length.toLocaleString("en")} / ${left} characters`
        )}
      </div>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </>
  );
}

export function Textarea({
  label,
  hint,
  error,
  id,
  required,
  className,
  limit,
  onChange,
  ref,
  value,
  defaultValue,
  rows = 5,
  ...props
}: TextareaProps) {
  const { controlId, hintId, errorId, describedBy } = useFieldIds(id, { hint, error });
  const { length, setTyped, callbackRef } = useLength(value, defaultValue, ref);
  const countId = limit ? `${controlId}-count` : undefined;
  const invalid = Boolean(error) || (limit !== undefined && length > limit);

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setTyped(event.target.value.length);
    onChange?.(event);
  }

  return (
    <FieldShell {...{ controlId, hintId, errorId, label, hint, error, required }}>
      <textarea
        ref={callbackRef}
        id={controlId}
        required={required}
        rows={rows}
        value={value}
        defaultValue={defaultValue}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy(countId)}
        className={cn(controlClasses, "py-3", focusRing, invalid && invalidClasses, className)}
        onChange={handleChange}
        {...props}
      />
      {countId && <CharacterCount id={countId} length={length} limit={limit!} />}
    </FieldShell>
  );
}
