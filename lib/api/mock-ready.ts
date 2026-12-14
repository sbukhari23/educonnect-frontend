let started: Promise<unknown> | undefined;

/**
 * In mock mode, resolves once the mock worker answers requests. Requests wait for it, so none
 * slips through to Next.js while the worker starts. Does nothing otherwise.
 */
export function mocksReady(): Promise<unknown> {
  if (
    process.env.NEXT_PUBLIC_API_MOCK !== "1" ||
    process.env.NODE_ENV === "test" ||
    typeof window === "undefined"
  ) {
    return Promise.resolve();
  }
  return (started ??= import("@/mocks/browser").then((mocks) => mocks.startMocks()));
}
