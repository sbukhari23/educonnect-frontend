import { HttpResponse } from "msw/http";

import type { ErrorCode } from "@/lib/api/error-codes";
import type { AuthUser, PaginationMeta } from "@/lib/api/types";
import { currentMockUser } from "@/lib/auth/mock";
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from "@/lib/limits";

export const api = (path: string) => `*/api/v1${path}`;

/** Forces a state for review: add ?mock=empty|error|slow|locked to the page address. */
export function scenario() {
  return new URLSearchParams(window.location.search).get("mock");
}

export const ok = (data: unknown, status = 200, meta?: PaginationMeta) =>
  HttpResponse.json({ success: true, data, ...(meta && { meta }) }, { status });

export const noContent = () => new HttpResponse(null, { status: 204 });

export function fail(
  status: number,
  code: ErrorCode,
  message: string,
  details?: { field: string; message: string }[],
) {
  return HttpResponse.json(
    { success: false, error: { code, message, ...(details && { details }) } },
    { status },
  );
}

export const notFound = () => fail(404, "NOT_FOUND", "Not found");
export const forbidden = () => fail(403, "FORBIDDEN", "Forbidden");
export const conflict = (message: string) => fail(409, "CONFLICT", message);
export const invalid = (field: string, message: string) =>
  fail(400, "VALIDATION_ERROR", "Invalid input", [{ field, message }]);

/** The signed-in user, or the response the backend would send instead. */
export function guard(role?: "admin"): AuthUser | ReturnType<typeof fail> {
  const user = currentMockUser();
  if (!user) return fail(401, "UNAUTHORIZED", "Sign in first");
  if (user.status === "suspended" || (role && user.role !== role)) return forbidden();
  return user;
}

export function paginate<T>(request: Request, items: T[]) {
  const query = new URL(request.url).searchParams;
  const page = Math.max(1, Number(query.get("page")) || 1);
  const limit = Math.min(MAX_PAGE_SIZE, Number(query.get("limit")) || DEFAULT_PAGE_SIZE);
  const all = scenario() === "empty" ? [] : items;
  return ok(all.slice((page - 1) * limit, page * limit), 200, { page, limit, total: all.length });
}

export async function body(request: Request): Promise<Record<string, unknown>> {
  return ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
}

/** The trimmed string, or undefined when it is missing or outside the limits. */
export function text(value: unknown, min: number, max: number) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed.length >= min && trimmed.length <= max ? trimmed : undefined;
}
