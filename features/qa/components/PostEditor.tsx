"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { MarkdownEditor } from "@/components/ui/MarkdownEditor";
import { Textarea } from "@/components/ui/Textarea";
import { TextField } from "@/components/ui/TextField";
import { fieldErrors, userMessage } from "@/lib/api/errors";
import { POST_BODY_MAX_LENGTH, QUESTION_TITLE_MAX_LENGTH } from "@/lib/limits";

import { bodyOnlySchema, questionSchema } from "../schemas";

type Props = {
  label: string;
  submitLabel: string;
  initialBody?: string;
  /** Give a title to edit a question. */
  initialTitle?: string;
  /** A plain box for short replies such as comments; otherwise the Markdown editor. */
  compact?: boolean;
  onSave: (value: { title: string; body: string }) => Promise<unknown>;
  onCancel: () => void;
  /** Moves focus into the box when it opens after a button press. */
  focusOnOpen?: boolean;
};

/** Write or change a post. Checks the limits first, then shows what the server says. */
export function PostEditor({
  label,
  submitLabel,
  initialBody = "",
  initialTitle,
  compact,
  onSave,
  onCancel,
  focusOnOpen,
}: Props) {
  const boxRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (focusOnOpen) boxRef.current?.focus();
  }, [focusOnOpen]);
  const [title, setTitle] = useState(initialTitle ?? "");
  const [body, setBody] = useState(initialBody);
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});
  const [failure, setFailure] = useState<string>();
  const [pending, setPending] = useState(false);
  const hasTitle = initialTitle !== undefined;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setFailure(undefined);
    const parsed = hasTitle
      ? questionSchema.safeParse({ title, body })
      : bodyOnlySchema.safeParse({ body });
    if (!parsed.success) {
      const issues = parsed.error.flatten().fieldErrors as Record<string, string[] | undefined>;
      setErrors({ title: issues.title?.[0], body: issues.body?.[0] });
      return;
    }
    setErrors({});
    setPending(true);
    try {
      await onSave({ title: title.trim(), body: body.trim() });
    } catch (error) {
      const server = fieldErrors(error);
      if (server.title || server.body) setErrors({ title: server.title, body: server.body });
      else setFailure(userMessage(error));
      setPending(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-3">
      {failure && <InlineAlert tone="danger">{failure}</InlineAlert>}
      {hasTitle && (
        <TextField
          label="Title"
          required
          value={title}
          maxLength={undefined}
          hint={`Up to ${QUESTION_TITLE_MAX_LENGTH} characters.`}
          error={errors.title}
          onChange={(event) => setTitle(event.target.value)}
        />
      )}
      {compact ? (
        <Textarea
          label={label}
          required
          rows={3}
          limit={POST_BODY_MAX_LENGTH}
          value={body}
          error={errors.body}
          ref={boxRef}
          onChange={(event) => setBody(event.target.value)}
        />
      ) : (
        <MarkdownEditor
          label={label}
          required
          value={body}
          onChange={setBody}
          error={errors.body}
        />
      )}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={pending}>
          {submitLabel}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={pending}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
