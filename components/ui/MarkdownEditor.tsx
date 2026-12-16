"use client";

import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import { Markdown } from "@tiptap/markdown";
import { type Editor, EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Code,
  Italic,
  Link2,
  List,
  ListOrdered,
  type LucideIcon,
  SquareCode,
} from "lucide-react";
import { Toolbar } from "radix-ui";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { fromEditorMarkdown, toEditorMarkdown } from "@/lib/editor-markdown";
import { POST_BODY_MAX_LENGTH } from "@/lib/limits";

import { Button } from "./Button";
import { controlClasses, type FieldProps, FieldShell, invalidClasses, useFieldIds } from "./Field";
import { focusRing } from "./styles";
import { CharacterCount } from "./Textarea";
import { TextField } from "./TextField";

const extensions = [
  // Underline has no Markdown form, so it is not offered.
  StarterKit.configure({ underline: false, link: { openOnClick: false } }),
  TableKit,
  TaskList,
  TaskItem,
  Markdown,
];

type Tool = {
  name: string;
  label: string;
  icon: LucideIcon;
  run?: (editor: Editor) => void;
};

const tools: Tool[] = [
  { name: "bold", label: "Bold", icon: Bold, run: (e) => e.chain().focus().toggleBold().run() },
  {
    name: "italic",
    label: "Italic",
    icon: Italic,
    run: (e) => e.chain().focus().toggleItalic().run(),
  },
  { name: "code", label: "Code", icon: Code, run: (e) => e.chain().focus().toggleCode().run() },
  {
    name: "codeBlock",
    label: "Code block",
    icon: SquareCode,
    run: (e) => e.chain().focus().toggleCodeBlock().run(),
  },
  {
    name: "bulletList",
    label: "Bulleted list",
    icon: List,
    run: (e) => e.chain().focus().toggleBulletList().run(),
  },
  {
    name: "orderedList",
    label: "Numbered list",
    icon: ListOrdered,
    run: (e) => e.chain().focus().toggleOrderedList().run(),
  },
  // Opens the address box instead of running at once.
  { name: "link", label: "Link", icon: Link2 },
];

/** Asks for the address of a link, in place of a browser prompt. */
function LinkBox({ editor, onDone }: { editor: Editor; onDone: () => void }) {
  const [url, setUrl] = useState<string>(editor.getAttributes("link").href ?? "");

  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus(), []);

  function apply() {
    const trimmed = url.trim();
    if (!trimmed) return;
    const href = /^(https?:|mailto:)/i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const chain = editor.chain().focus();
    if (editor.state.selection.empty && !editor.isActive("link")) {
      chain.insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href } }] });
    } else {
      chain.extendMarkRange("link").setLink({ href });
    }
    chain.run();
    onDone();
  }

  return (
    <div className="flex flex-wrap items-end gap-2">
      <TextField
        label="Web address"
        type="url"
        ref={inputRef}
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        onKeyDown={(event) => {
          // Enter must add the link, not submit the post.
          if (event.key === "Enter") {
            event.preventDefault();
            apply();
          }
          if (event.key === "Escape") onDone();
        }}
      />
      <Button variant="secondary" onClick={apply}>
        Add link
      </Button>
      {editor.isActive("link") && (
        <Button
          variant="ghost"
          onClick={() => {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            onDone();
          }}
        >
          Remove link
        </Button>
      )}
    </div>
  );
}

export type MarkdownEditorProps = FieldProps & {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  limit?: number;
};

/** A rich text box: formatting shows as you type, and the value stays Markdown. */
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
  limit = POST_BODY_MAX_LENGTH,
}: MarkdownEditorProps) {
  const [linking, setLinking] = useState(false);
  const { controlId, hintId, errorId, describedBy } = useFieldIds(id, { hint, error });
  const countId = `${controlId}-count`;
  const labelId = `${controlId}-label`;
  const invalid = Boolean(error) || value.length > limit;
  // What the editor last reported, to tell an outside change (such as a reset) from typing.
  const reported = useRef(value);

  const editor = useEditor({
    extensions,
    content: toEditorMarkdown(value),
    contentType: "markdown",
    immediatelyRender: false,
    injectCSS: false,
    editable: !disabled,
    editorProps: {
      attributes: {
        id: controlId,
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelId,
        "aria-describedby": describedBy(countId) ?? "",
        "aria-invalid": String(invalid),
        "aria-required": String(Boolean(required)),
        class: cn(
          controlClasses,
          "rich-text min-h-touch py-3",
          focusRing,
          invalid && invalidClasses,
        ),
      },
    },
    onUpdate: ({ editor: current }) => {
      const next = current.isEmpty ? "" : fromEditorMarkdown(current.getMarkdown());
      reported.current = next;
      onChange(next);
    },
    onBlur,
  });

  useEffect(() => {
    if (!editor || value === reported.current) return;
    reported.current = value;
    editor.commands.setContent(toEditorMarkdown(value), {
      contentType: "markdown",
      emitUpdate: false,
    });
  }, [editor, value]);

  const active = useEditorState({
    editor,
    selector: ({ editor: current }) =>
      tools.filter((tool) => current?.isActive(tool.name)).map((tool) => tool.name),
  });

  return (
    <FieldShell
      {...{ controlId, hintId, errorId, label, hint, error, required }}
      labelId={labelId}
      onLabelClick={() => editor?.commands.focus()}
    >
      <Toolbar.Root aria-label="Formatting" className="flex flex-wrap md:gap-1">
        {tools.map(({ name, label: title, icon: Icon, run }) => (
          <Toolbar.Button
            key={name}
            type="button"
            aria-label={title}
            title={title}
            aria-pressed={active?.includes(name) ?? false}
            disabled={disabled || !editor}
            // A click must not take focus from the text, or keys typed right after it are lost.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => (run ? run(editor!) : setLinking((open) => !open))}
            className={cn(
              "inline-flex min-h-touch min-w-touch items-center justify-center rounded-control border border-transparent hover:bg-overlay-hover disabled:opacity-50 aria-pressed:border-primary-600 aria-pressed:bg-tint-primary aria-pressed:text-primary-600",
              focusRing,
            )}
          >
            <Icon aria-hidden="true" className="size-4" />
          </Toolbar.Button>
        ))}
      </Toolbar.Root>
      {linking && editor && <LinkBox editor={editor} onDone={() => setLinking(false)} />}
      <EditorContent editor={editor} />
      <CharacterCount id={countId} length={value.length} limit={limit} />
    </FieldShell>
  );
}
