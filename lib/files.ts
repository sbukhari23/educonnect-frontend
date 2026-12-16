// File rules (FR-044), shared by the dropzone and the upload helper.
import type { ResourceFileType } from "@/lib/api/types";
import { MAX_RESOURCE_FILE_BYTES, RESOURCE_FILE_TYPES } from "@/lib/limits";

export const allowedExtensions = Object.keys(RESOURCE_FILE_TYPES);
export const maxMegabytes = MAX_RESOURCE_FILE_BYTES / (1024 * 1024);
export const allowedTypeList = allowedExtensions.map((e) => e.toUpperCase()).join(", ");

/** Returns a message for the user, or undefined when the file can be uploaded. */
export function validateFile(file: File): string | undefined {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const expected = (RESOURCE_FILE_TYPES as Record<string, string>)[extension];
  // Some systems report no MIME type; the server checks the content either way.
  if (!expected || (file.type && file.type !== expected)) {
    return `This file type is not supported. Use ${allowedTypeList}.`;
  }
  if (file.size === 0) return "This file is empty.";
  if (file.size > MAX_RESOURCE_FILE_BYTES) {
    return `This file is larger than ${maxMegabytes} MB.`;
  }
  return undefined;
}

/** The backend's file type for an allowed MIME type. */
export function fileTypeOfMime(mimeType: string): ResourceFileType {
  if (mimeType === "image/jpeg") return "jpeg";
  const match = Object.entries(RESOURCE_FILE_TYPES).find(([, mime]) => mime === mimeType);
  return (match?.[0] ?? "txt") as ResourceFileType;
}
