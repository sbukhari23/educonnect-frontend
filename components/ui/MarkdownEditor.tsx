"use client";

import { Bold, Code, Italic, Link2, List, type LucideIcon } from "lucide-react";
import { Tabs, Toolbar } from "radix-ui";
import { useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { POST_BODY_MAX_LENGTH } from "@/lib/limits";

import { controlClasses, type FieldProps, FieldShell, invalidClasses, useFieldIds } from "./Field";
import { Markdown } from "./Markdown";
import { focusRing } from "./styles";
import { CharacterCount } from "./Textarea";

export type Format = "bold" | "italic" | "code" | "list" | "link";

/** Applies a Markdown format to the selected text and returns the new selection. */
export function applyFormat(value: string, start: number, end: number, format: Format) {
  const selected = value.slice(start, end);
  const wrap = (before: string, after: string, fallback: string) => {
    const inner = selected || fallback;
    return {
      value: value.slice(0, start) + before + inner + after + value.slice(end),
      start: start + before.length,
      end: start + before.length + inner.length,
    };
  };

  switch (format) {
    case "bold":
      return wrap("**", "**", "bold text");
    case "italic":
      return wrap("_", "_", "italic text");
    case "code":
      return selected.includes("\n") ? wrap("```\n", "\n```", "code") : wrap("`", "`", "code");
    case "link":
      return wrap("[", "](https://)", "link text");
    case "list": {
      const lineStart = start === 0 ? 0 : value.lastIndexOf("\n", start - 1) + 1;
      const block = value.slice(lineStart, end);
      const listed = block.replace(/^/gm, "- ");
      return {
        value: value.slice(0, lineStart) + listed + value.slice(end),
        start: start + 2,
        end: end + listed.length - block.length,
      };
    }
  }
}

const tools: { format: Format; label: string; icon: LucideIcon }[] = [
  { format: "bold", label: "Bold", icon: Bold },
  { format: "italic", label: "Italic", icon: Italic },
  { format: "code", label: "Code", icon: Code },
  { format: "list", label: "Bulleted list", icon: List },
  { format: "link", label: "Link", icon: Link2 },
];

const tabClasses = cn(
  "min-h-12 min-w-12 rounded-control px-3 text-body-sm text-content-secondary hover:bg-overlay-hover aria-selected:bg-tint-primary aria-selected:font-semibold aria-selected:text-primary-600",
  focusRing,
);

export type MarkdownEditorProps = FieldProps & {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  limit?: number;
  rows?: number;
};

export function MarkdownEditor({
  value,
  onChange,
  onBlur,
  label,
  hint,
  error,
  id,
  required,
  disabled,
  placeholder,
  limit = POST_BODY_MAX_LENGTH,
  rows = 8,
}: MarkdownEditorProps) {
  const [tab, setTab] = useState("write");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { controlId, hintId, errorId, describedBy } = useFieldIds(id, { hint, error });
  const countId = `${controlId}-count`;
  const invalid = Boolean(error) || value.length > limit;

  function format(kind: Format) {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const next = applyFormat(value, textarea.selectionStart, textarea.selectionEnd, kind);
    onChange(next.value);
    // Restore the selection after React has written the new value.
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(next.start, next.end);
    });
  }

  return (
    <FieldShell {...{ controlId, hintId, errorId, label, hint, error, required }}>
      <Tabs.Root value={tab} onValueChange={setTab} className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs.List aria-label={`${label}: write or preview`} className="flex gap-1">
            <Tabs.Trigger value="write" className={tabClasses}>
              Write
            </Tabs.Trigger>
            <Tabs.Trigger value="preview" className={tabClasses}>
              Preview
            </Tabs.Trigger>
          </Tabs.List>
          {tab === "write" && (
            <Toolbar.Root aria-label="Formatting" className="flex flex-wrap gap-1">
              {tools.map(({ format: kind, label: name, icon: Icon }) => (
                <Toolbar.Button
                  key={kind}
                  type="button"
                  aria-label={name}
                  title={name}
                  disabled={disabled}
                  onClick={() => format(kind)}
                  className={cn(
                    "inline-flex size-12 items-center justify-center rounded-control hover:bg-overlay-hover disabled:opacity-50",
                    focusRing,
                  )}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </Toolbar.Button>
              ))}
            </Toolbar.Root>
          )}
        </div>
        {/* Kept mounted so the label always points at the textarea. */}
        <Tabs.Content value="write" forceMount hidden={tab !== "write"}>
          <textarea
            ref={textareaRef}
            id={controlId}
            value={value}
            rows={rows}
            required={required}
            disabled={disabled}
            placeholder={placeholder}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy(countId)}
            onChange={(event) => onChange(event.target.value)}
            onBlur={onBlur}
            className={cn(controlClasses, "py-3", focusRing, invalid && invalidClasses)}
          />
        </Tabs.Content>
        <Tabs.Content
          value="preview"
          className={cn("rounded-input border border-border-divider bg-surface p-3", focusRing)}
        >
          {value.trim() ? (
            <Markdown>{value}</Markdown>
          ) : (
            <p className="text-content-secondary">Nothing to preview yet.</p>
          )}
        </Tabs.Content>
      </Tabs.Root>
      <CharacterCount id={countId} length={value.length} limit={limit} />
    </FieldShell>
  );
}
