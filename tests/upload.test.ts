import { http, HttpResponse } from "msw/http";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { setUnauthorizedHandler } from "@/lib/api/client";
import type { ApiError } from "@/lib/api/errors";
import { isCancelled, uploadFile } from "@/lib/api/upload";

// A test-only path: the real upload route is not defined yet.
const server = setupServer();
const route = (status: number, body: object, onRequest?: (request: Request) => void) =>
  server.use(
    http.post("*/api/v1/test-upload", ({ request }) => {
      onRequest?.(request);
      return HttpResponse.json(body, { status });
    }),
  );

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => {
  server.resetHandlers();
  setUnauthorizedHandler(undefined);
});
afterAll(() => server.close());

const pdf = () => new File(["content"], "notes.pdf", { type: "application/pdf" });
const upload = (extra: Partial<Parameters<typeof uploadFile>[0]> = {}) =>
  uploadFile({ path: "/test-upload", file: pdf(), fieldName: "file", ...extra });
const failure = async (promise: Promise<unknown>) => (await promise.catch((e) => e)) as ApiError;

describe("uploadFile", () => {
  it("sends multipart data, reports progress and returns the data", async () => {
    let type = "";
    route(200, { success: true, data: { id: "r1" } }, (request) => {
      type = request.headers.get("content-type") ?? "";
    });
    const onProgress = vi.fn();
    await expect(upload({ onProgress })).resolves.toEqual({ id: "r1" });
    expect(type).toContain("multipart/form-data");
    expect(onProgress).toHaveBeenLastCalledWith(100);
  });

  it("refuses a bad file without sending it", async () => {
    const onRequest = vi.fn();
    route(200, {}, onRequest);
    const file = new File(["x"], "a.zip", { type: "application/zip" });
    const error = await failure(upload({ file }));
    expect(error).toMatchObject({ status: 400, code: "VALIDATION_ERROR" });
    expect(onRequest).not.toHaveBeenCalled();
  });

  it("maps server errors and reports a 401", async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    route(401, { success: false, error: { code: "UNAUTHORIZED", message: "no" } });
    await expect(failure(upload())).resolves.toMatchObject({ status: 401 });
    expect(handler).toHaveBeenCalledOnce();
  });

  it("reports a network failure and succeeds on retry", async () => {
    server.use(http.post("*/api/v1/test-upload", () => HttpResponse.error(), { once: true }));
    await expect(failure(upload())).resolves.toMatchObject({ kind: "network" });
    route(200, { success: true, data: 1 });
    await expect(upload()).resolves.toBe(1);
  });

  it("can be cancelled", async () => {
    route(200, { success: true, data: 1 });
    const controller = new AbortController();
    const running = upload({ signal: controller.signal });
    controller.abort();
    expect(isCancelled(await failure(running))).toBe(true);
  });
});
