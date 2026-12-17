"use client";

import { type ReactNode, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { useToast } from "@/components/ui/Toast";
import { ApiError, fieldErrors, userMessage } from "@/lib/api/errors";
import { isCancelled } from "@/lib/api/upload";

import { useUploadResourceFile } from "../api";

/** Refusals that would repeat for the same file, so no retry is offered. */
const FINAL_STATUSES = [400, 403, 409, 413];

/** Step 2 of an upload: the file, with progress, cancel and retry. */
export function FileUpload({
  communityId,
  resourceId,
  onPublished,
  secondary,
}: {
  communityId: string;
  resourceId: string;
  onPublished?: () => void;
  /** Shown beside the publish button while nothing is uploading. */
  secondary?: ReactNode;
}) {
  const toast = useToast();
  const upload = useUploadResourceFile(communityId, resourceId);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number>();
  const [problem, setProblem] = useState<{ message: string; retry: boolean }>();
  const controller = useRef<AbortController>(null);
  const uploading = progress !== undefined;

  async function send() {
    if (!file) return;
    setProblem(undefined);
    setProgress(0);
    controller.current = new AbortController();
    try {
      await upload.mutateAsync({
        file,
        onProgress: setProgress,
        signal: controller.current.signal,
      });
      toast({ title: "Resource published", tone: "success" });
      onPublished?.();
    } catch (error) {
      setProgress(undefined);
      if (isCancelled(error)) {
        setProblem({ message: "Upload cancelled. Your details are saved.", retry: true });
      } else if (error instanceof ApiError && FINAL_STATUSES.includes(error.status ?? 0)) {
        setProblem({ message: fieldErrors(error).file ?? userMessage(error), retry: false });
      } else {
        setProblem({ message: "Upload failed. Your details are saved. Retry.", retry: true });
      }
    }
  }

  return (
    <>
      <FileDropzone
        label="File"
        file={file}
        onFileChange={(next) => {
          setFile(next);
          setProblem(undefined);
        }}
        error={problem?.message}
        progress={progress}
      />
      <div className="flex flex-col gap-3 md:flex-row">
        {uploading ? (
          // Once everything is sent the server finishes on its own, so there is nothing to cancel.
          progress < 100 && (
            <Button variant="secondary" onClick={() => controller.current?.abort()}>
              Cancel upload
            </Button>
          )
        ) : (
          <>
            <Button onClick={send} disabled={!file}>
              {problem?.retry ? "Retry upload" : "Publish resource"}
            </Button>
            {secondary}
          </>
        )}
      </div>
    </>
  );
}
