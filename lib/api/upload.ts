// Multipart upload with progress. fetch cannot report upload progress, so this uses XHR.
// The caller gives the path and field name: the backend has not defined the route yet (Q-9).
import type { z } from "zod";

import { validateFile } from "@/lib/files";

import { apiUrl, notifyUnauthorized, validate } from "./client";
import { ApiError, errorFromResponse } from "./errors";
import { mocksReady } from "./mock-ready";

/** Long enough for 25 MB on a slow connection. */
export const UPLOAD_TIMEOUT_MS = 10 * 60 * 1000;

export type UploadOptions<T> = {
  /** Path under /api/v1, including the resource id, so a retry reuses the same record. */
  path: string;
  file: File;
  fieldName: string;
  method?: "POST" | "PUT";
  onProgress?: (percent: number) => void;
  /** Abort to cancel; the promise then rejects with an AbortError. */
  signal?: AbortSignal;
  schema?: z.ZodType<T>;
};

const cancelled = () => new DOMException("Upload cancelled", "AbortError");

export const isCancelled = (error: unknown) =>
  error instanceof DOMException && error.name === "AbortError";

export async function uploadFile<T>(options: UploadOptions<T>): Promise<T> {
  const { path, file, fieldName, method = "POST", onProgress, signal, schema } = options;
  const problem = validateFile(file);
  if (problem) {
    throw new ApiError({
      kind: "http",
      status: 400,
      code: "VALIDATION_ERROR",
      message: problem,
      details: [{ field: fieldName, message: problem }],
    });
  }
  await mocksReady();
  if (signal?.aborted) throw cancelled();

  const body = new FormData();
  body.append(fieldName, file);

  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const abort = () => xhr.abort();
    const settle = (run: () => void) => {
      signal?.removeEventListener("abort", abort);
      run();
    };
    const failed = (kind: "network" | "timeout", message: string) =>
      settle(() => reject(new ApiError({ kind, message })));

    xhr.open(method, apiUrl(path));
    xhr.withCredentials = true;
    xhr.timeout = UPLOAD_TIMEOUT_MS;
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onerror = () => failed("network", "Network error");
    xhr.ontimeout = () => failed("timeout", "Upload timed out");
    xhr.onabort = () => settle(() => reject(cancelled()));
    xhr.onload = () =>
      settle(() => {
        let parsed: unknown = null;
        try {
          parsed = JSON.parse(xhr.responseText);
        } catch {
          // Handled below: not an API answer.
        }
        if (xhr.status === 401) notifyUnauthorized();
        const envelope = parsed as { success?: boolean; data?: unknown } | null;
        if (xhr.status >= 300) return reject(errorFromResponse(xhr.status, parsed));
        if (envelope?.success !== true) {
          return reject(
            new ApiError({ kind: "invalid", status: xhr.status, message: "Unexpected response" }),
          );
        }
        try {
          onProgress?.(100);
          resolve(validate(schema, envelope.data));
        } catch (error) {
          reject(error);
        }
      });

    signal?.addEventListener("abort", abort, { once: true });
    xhr.send(body);
  });
}
