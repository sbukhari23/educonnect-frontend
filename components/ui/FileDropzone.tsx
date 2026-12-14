"use client";

import { FileText, Upload, X } from "lucide-react";
import { type ChangeEvent, type DragEvent, useId, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { MAX_RESOURCE_FILE_BYTES, RESOURCE_FILE_TYPES } from "@/lib/limits";

import { Button } from "./Button";
import { FieldError } from "./Field";
import { IconButton } from "./IconButton";
import { ProgressBar } from "./ProgressBar";

const extensions = Object.keys(RESOURCE_FILE_TYPES);
const maxMegabytes = MAX_RESOURCE_FILE_BYTES / (1024 * 1024);
const typeList = extensions.map((e) => e.toUpperCase()).join(", ");

/** Returns a message for the user, or undefined when the file can be uploaded. */
export function validateFile(file: File): string | undefined {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const expected = (RESOURCE_FILE_TYPES as Record<string, string>)[extension];
  // Some systems report no MIME type; the server checks the content either way.
  if (!expected || (file.type && file.type !== expected)) {
    return `This file type is not supported. Use ${typeList}.`;
  }
  if (file.size === 0) return "This file is empty.";
  if (file.size > MAX_RESOURCE_FILE_BYTES) {
    return `This file is larger than ${maxMegabytes} MB.`;
  }
  return undefined;
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export type FileDropzoneProps = {
  label: string;
  file: File | null;
  onFileChange: (file: File | null) => void;
  /** Error from the form or the upload. Type and size errors are handled here. */
  error?: string;
  /** 0 to 100 while uploading. */
  progress?: number;
  disabled?: boolean;
};

export function FileDropzone({
  label,
  file,
  onFileChange,
  error,
  progress,
  disabled,
}: FileDropzoneProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState<string>();
  const uploading = progress !== undefined;
  const blocked = disabled || uploading;
  const message = rejected ?? error;

  function take(next: File | undefined) {
    if (!next) return;
    const problem = validateFile(next);
    setRejected(problem);
    if (!problem) onFileChange(next);
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) {
    take(event.target.files?.[0]);
    // Lets the same file be chosen again after removing it.
    event.target.value = "";
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    if (!blocked) take(event.dataTransfer.files[0]);
  }

  return (
    <div role="group" aria-labelledby={`${id}-label`} className="flex flex-col gap-2">
      <p id={`${id}-label`} className="text-body-sm">
        {label}
      </p>
      {/* Drag and drop is an extra; the button below does the same from the keyboard. */}
      <div
        onDragOver={(event) => {
          event.preventDefault();
          if (!blocked) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex flex-col items-center gap-3 rounded-control border border-dashed border-border-control bg-surface p-6 text-center",
          dragging && "border-2 border-primary-600 bg-tint-primary",
          message && "border-danger",
        )}
      >
        <Upload aria-hidden="true" className="size-8 text-content-secondary" />
        <p className="text-body-sm">Drag a file here, or</p>
        <Button
          variant="secondary"
          disabled={blocked}
          aria-describedby={`${id}-rules`}
          onClick={() => inputRef.current?.click()}
        >
          {file ? "Choose a different file" : "Choose file"}
        </Button>
        <p id={`${id}-rules`} className="text-caption text-content-secondary">
          {typeList}. Up to {maxMegabytes} MB.
        </p>
        <input
          ref={inputRef}
          type="file"
          hidden
          accept={extensions.map((e) => `.${e}`).join(",")}
          onChange={handleInput}
        />
      </div>
      {file && (
        <div className="flex items-center gap-3 rounded-control border border-border-divider bg-surface py-1 pl-3 pr-1">
          <FileText aria-hidden="true" className="size-6 shrink-0" />
          <p className="min-w-0 flex-1 break-words py-2 text-body-sm">
            {file.name} <span className="text-content-secondary">({formatBytes(file.size)})</span>
          </p>
          <IconButton
            label={`Remove ${file.name}`}
            icon={X}
            disabled={blocked}
            onClick={() => {
              setRejected(undefined);
              onFileChange(null);
            }}
          />
        </div>
      )}
      {uploading && <ProgressBar label="Uploading" value={progress} />}
      <div role="alert">
        <FieldError>{message}</FieldError>
      </div>
    </div>
  );
}
