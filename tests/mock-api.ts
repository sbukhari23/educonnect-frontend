import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, beforeEach } from "vitest";

import { setMockSession } from "@/lib/auth/mock";
import { resetDb } from "@/mocks/data/db";
import { handlers } from "@/mocks/handlers";

/** Serves the mock API to a test file, with a signed-in student and fresh data in each test. */
export function serveMockApi(account: Parameters<typeof setMockSession>[0] = "student") {
  const server = setupServer(...handlers);
  beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
  beforeEach(() => setMockSession(account));
  afterEach(() => {
    resetDb();
    setMockSession(null);
    window.history.replaceState(null, "", "/");
  });
  afterAll(() => server.close());
  return server;
}
