import { LOGIN_LOCKOUT_MINUTES } from "@/lib/limits";

import { ERROR_CODES, type ErrorCode } from "./error-codes";

export type FieldDetail = { field: string; message: string };

/** How the request failed: an HTTP answer, no answer, or an answer of the wrong shape. */
export type FailureKind = "http" | "network" | "timeout" | "invalid";

export class ApiError extends Error {
  readonly kind: FailureKind;
  readonly status: number;
  readonly code?: ErrorCode;
  readonly details: FieldDetail[];

  constructor(init: {
    kind: FailureKind;
    message: string;
    status?: number;
    code?: ErrorCode;
    details?: FieldDetail[];
    cause?: unknown;
  }) {
    super(init.message, { cause: init.cause });
    this.name = "ApiError";
    this.kind = init.kind;
    this.status = init.status ?? 0;
    this.code = init.code;
    this.details = init.details ?? [];
  }
}

/** Reads the error envelope; anything else (a proxy page, a Better Auth body) keeps the status. */
export function errorFromResponse(status: number, body: unknown) {
  const envelope = (body as { error?: Record<string, unknown> } | null)?.error;
  const message = envelope?.message ?? (body as { message?: unknown } | null)?.message;
  const code = ERROR_CODES.find((c) => c === envelope?.code);
  return new ApiError({
    kind: "http",
    status,
    code,
    message: typeof message === "string" ? message : `Request failed (${status})`,
    details: Array.isArray(envelope?.details) ? (envelope.details as FieldDetail[]) : [],
  });
}

/** `details` as { field: message }, keeping the first message per field, for form errors. */
export function fieldErrors(error: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (!(error instanceof ApiError)) return result;
  for (const { field, message } of error.details) result[field] ??= message;
  return result;
}

/** Text for the user. Backend messages are not shown (docs/plan/03-backend.md 3.3). */
export function userMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Something went wrong. Try again.";
  if (error.kind === "network") return "Could not reach the server. Check your connection.";
  if (error.kind === "timeout") return "The server took too long to answer. Try again.";
  switch (error.status) {
    case 400:
      return "Check what you entered and try again.";
    case 401:
      return "Your session has ended. Log in again.";
    case 403:
      return "You do not have permission to do that.";
    case 404:
      return "That could not be found. It may have been removed.";
    case 409:
      return "That is no longer possible. Refresh the page and try again.";
    case 429:
      return `Too many attempts. Try again in ${LOGIN_LOCKOUT_MINUTES} minutes.`;
    default:
      return "The server had a problem. Try again.";
  }
}
