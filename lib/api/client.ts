// The only way to call app routes. Better Auth routes go through lib/auth/client.ts.
import type { z } from "zod";

import { ApiError, errorFromResponse } from "./errors";
import { mocksReady } from "./mock-ready";
import type { PaginationMeta } from "./types";

export const API_BASE = "/api/v1";
export const REQUEST_TIMEOUT_MS = 30_000;

export type Query = Record<string, string | number | boolean | undefined>;

export type RequestOptions<T> = {
  query?: Query;
  body?: unknown;
  /** Checked outside production, so drift from the backend fails loudly. */
  schema?: z.ZodType<T>;
  signal?: AbortSignal;
};

export type Page<T> = { items: T[]; meta: PaginationMeta };

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

let onUnauthorized: (() => void) | undefined;

/** Called once for every 401, to end the session in the UI. */
export function setUnauthorizedHandler(handler: (() => void) | undefined) {
  onUnauthorized = handler;
}

export function notifyUnauthorized() {
  onUnauthorized?.();
}

export function apiUrl(path: string, query?: Query) {
  const url = new URL(`${API_BASE}${path}`, window.location.origin);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }
  return url.toString();
}

export function validate<T>(schema: z.ZodType<T> | undefined, data: unknown): T {
  if (!schema || process.env.NODE_ENV === "production") return data as T;
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  throw new ApiError({
    kind: "invalid",
    message: `Unexpected response shape: ${result.error.message}`,
    cause: result.error,
  });
}

async function send(method: Method, path: string, options: RequestOptions<unknown>) {
  await mocksReady();
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  try {
    return await fetch(apiUrl(path, options.query), {
      method,
      credentials: "include",
      signal,
      headers: options.body === undefined ? {} : { "Content-Type": "application/json" },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch (cause) {
    // A cancelled request is not a failure to report.
    if (options.signal?.aborted) throw cause;
    throw new ApiError({
      kind: timeout.aborted ? "timeout" : "network",
      message: timeout.aborted ? "Request timed out" : "Network error",
      cause,
    });
  }
}

async function request(method: Method, path: string, options: RequestOptions<unknown>) {
  let response: Response;
  try {
    response = await send(method, path, options);
  } catch (error) {
    // Only reads are retried: a write may already have reached the server.
    if (method !== "GET" || !(error instanceof ApiError) || error.kind !== "network") throw error;
    response = await send(method, path, options);
  }

  if (response.status === 204) return { data: undefined, meta: undefined };
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401) notifyUnauthorized();
    throw errorFromResponse(response.status, body);
  }
  const envelope = body as { success?: boolean; data?: unknown; meta?: PaginationMeta } | null;
  if (envelope?.success !== true) {
    throw new ApiError({
      kind: "invalid",
      status: response.status,
      message: "Response is not in the API envelope",
    });
  }
  return { data: envelope.data, meta: envelope.meta };
}

async function one<T>(method: Method, path: string, options: RequestOptions<T> = {}) {
  const { data } = await request(method, path, options);
  return validate(options.schema, data);
}

export const api = {
  get: <T>(path: string, options?: RequestOptions<T>) => one<T>("GET", path, options),
  post: <T>(path: string, options?: RequestOptions<T>) => one<T>("POST", path, options),
  put: <T>(path: string, options?: RequestOptions<T>) => one<T>("PUT", path, options),
  patch: <T>(path: string, options?: RequestOptions<T>) => one<T>("PATCH", path, options),
  delete: <T = void>(path: string, options?: RequestOptions<T>) => one<T>("DELETE", path, options),

  /** A GET whose `data` is one object and which also carries pagination `meta` (search). */
  async getWithMeta<T>(path: string, options: RequestOptions<T> = {}) {
    const { data, meta } = await request("GET", path, options);
    if (!meta) throw new ApiError({ kind: "invalid", message: "Expected pagination details" });
    return { data: validate(options.schema, data), meta };
  },

  /** A paginated GET. `schema` describes one item. */
  async list<T>(path: string, options: RequestOptions<T> = {}): Promise<Page<T>> {
    const { data, meta } = await request("GET", path, options);
    if (!Array.isArray(data) || !meta) {
      throw new ApiError({ kind: "invalid", message: "Expected a paginated list" });
    }
    return { items: data.map((item) => validate(options.schema, item)), meta };
  },
};
