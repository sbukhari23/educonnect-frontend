import { delay } from "msw";
import { http } from "msw/http";

import { api, fail, ok, scenario } from "../http";

export const commonHandlers = [
  // Returning nothing passes the request on to the handler that owns it.
  http.all(api("/*"), async ({ request }) => {
    const state = scenario();
    if (state === "slow") await delay(3500);
    const path = new URL(request.url).pathname;
    if (state === "error" && !/\/(auth\/|health)/.test(path)) {
      return fail(500, "INTERNAL_ERROR", "Mock failure");
    }
  }),
  http.get(api("/health"), () =>
    ok({
      status: "ok",
      database: "connected",
      pgvector: true,
      timestamp: new Date().toISOString(),
      uptime: 1,
    }),
  ),
];
