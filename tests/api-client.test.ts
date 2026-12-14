import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { api, setUnauthorizedHandler } from "@/lib/api/client";
import { type ApiError, fieldErrors, userMessage } from "@/lib/api/errors";

const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });
const ok = (data: unknown, meta?: unknown) => json(200, { success: true, data, meta });

function stubFetch(...results: (Response | Error)[]) {
  const fetch = vi.fn<typeof globalThis.fetch>();
  for (const result of results) {
    if (result instanceof Error) fetch.mockRejectedValueOnce(result);
    else fetch.mockResolvedValueOnce(result);
  }
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

const failure = async (promise: Promise<unknown>) => (await promise.catch((e) => e)) as ApiError;

afterEach(() => {
  vi.unstubAllGlobals();
  setUnauthorizedHandler(undefined);
});

describe("api client", () => {
  it("calls the same origin with cookies and unwraps the envelope", async () => {
    const fetch = stubFetch(ok({ id: "1" }));
    await expect(api.get("/users/me")).resolves.toEqual({ id: "1" });
    const [url, init] = fetch.mock.calls[0]!;
    expect(url).toBe(`${window.location.origin}/api/v1/users/me`);
    expect(init).toMatchObject({ method: "GET", credentials: "include" });
  });

  it("sends JSON bodies and drops empty query values", async () => {
    const fetch = stubFetch(ok([], { page: 2, limit: 20, total: 0 }), ok({}));
    await api.list("/communities", { query: { search: "", page: 2, limit: undefined } });
    expect(fetch.mock.calls[0]![0]).toMatch(/\/communities\?page=2$/);
    await api.post("/x", { body: { a: 1 } });
    expect(fetch.mock.calls[1]![1]).toMatchObject({
      body: '{"a":1}',
      headers: { "Content-Type": "application/json" },
    });
  });

  it("returns nothing for 204", async () => {
    stubFetch(new Response(null, { status: 204 }));
    await expect(api.delete("/x")).resolves.toBeUndefined();
  });

  it("turns the error envelope into ApiError with field messages", async () => {
    stubFetch(
      json(400, {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "bad",
          details: [{ field: "title", message: "Too short" }],
        },
      }),
    );
    const error = await failure(api.post("/x", { body: {} }));
    expect(error).toMatchObject({ status: 400, code: "VALIDATION_ERROR", kind: "http" });
    expect(fieldErrors(error)).toEqual({ title: "Too short" });
    expect(userMessage(error)).toBe("Check what you entered and try again.");
  });

  it("survives an error page that is not JSON", async () => {
    stubFetch(new Response("<html>", { status: 502 }));
    const error = await failure(api.get("/x"));
    expect(error.status).toBe(502);
    expect(userMessage(error)).toBe("The server had a problem. Try again.");
  });

  it("reports a 401 to the handler", async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    stubFetch(json(401, {}), json(403, {}));
    await failure(api.get("/x"));
    await failure(api.get("/x"));
    expect(handler).toHaveBeenCalledOnce();
  });

  it("retries a read once after a network error, and never a write", async () => {
    let fetch = stubFetch(new TypeError("offline"), ok(1));
    await expect(api.get("/x")).resolves.toBe(1);
    expect(fetch).toHaveBeenCalledTimes(2);
    fetch = stubFetch(new TypeError("offline"));
    const error = await failure(api.post("/x"));
    expect(error.kind).toBe("network");
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("fails loudly when the shape drifts", async () => {
    stubFetch(ok({ id: 5 }));
    const error = await failure(api.get("/x", { schema: z.object({ id: z.string() }) }));
    expect(error.kind).toBe("invalid");
  });
});
