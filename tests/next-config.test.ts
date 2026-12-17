import { describe, expect, it } from "vitest";

import { MAX_RESOURCE_FILE_BYTES, UPLOAD_TIMEOUT_MS } from "@/lib/limits";
import nextConfig from "@/next.config";

describe("next config", () => {
  it("does not cut a forwarded upload off before the browser gives up", () => {
    expect(nextConfig.experimental?.proxyTimeout).toBeGreaterThanOrEqual(UPLOAD_TIMEOUT_MS);
  });

  it("forwards the whole of the largest file, not just the first 10 MB", () => {
    expect(nextConfig.experimental?.proxyClientMaxBodySize).toBeGreaterThan(
      MAX_RESOURCE_FILE_BYTES,
    );
  });
});
