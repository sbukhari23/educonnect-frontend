// File rules (FR-044), shared by the dropzone and the upload helper.
import type { ResourceKind } from "@/lib/api/types";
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

/** Which kind of resource a file is, from its MIME type. */
export function kindOfMime(mimeType: string): ResourceKind {
  if (mimeType === "application/pdf") return "pdf";
  if (mimeType.includes("wordprocessingml")) return "document";
  if (mimeType.includes("presentationml")) return "slides";
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  return "text";
}
