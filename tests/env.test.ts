import { describe, expect, it } from "vitest";

import { parseEnv } from "@/lib/env";
import { securityHeaders } from "@/lib/security-headers";

describe("parseEnv", () => {
  it("accepts a backend origin and trims trailing slashes", () => {
    const env = parseEnv({ BACKEND_ORIGIN: "http://localhost:4000/" });
    expect(env).toEqual({
      backendOrigin: "http://localhost:4000",
      apiMock: false,
      appUrl: "http://localhost:3000",
    });
  });

  it("does not need a backend when mocks are on", () => {
    expect(parseEnv({ NEXT_PUBLIC_API_MOCK: "1" }).apiMock).toBe(true);
  });

  it("requires a backend in production when mocks are off", () => {
    expect(() => parseEnv({ NODE_ENV: "production" })).toThrow(/BACKEND_ORIGIN/);
  });

  it("falls back to the local backend outside production", () => {
    expect(parseEnv({ NODE_ENV: "development" }).backendOrigin).toBe("http://localhost:4000");
  });

  it("rejects bad values and lists them", () => {
    expect(() => parseEnv({ BACKEND_ORIGIN: "nope", NEXT_PUBLIC_API_MOCK: "yes" })).toThrow(
      /BACKEND_ORIGIN[\s\S]*NEXT_PUBLIC_API_MOCK/,
    );
  });

  it("treats empty strings as unset", () => {
    expect(
      parseEnv({ BACKEND_ORIGIN: "", NEXT_PUBLIC_API_MOCK: "1", NODE_ENV: "production" })
        .backendOrigin,
    ).toBeUndefined();
  });
});

describe("securityHeaders", () => {
  it("blocks framing and unsafe-eval in production", () => {
    const h = Object.fromEntries(securityHeaders({ dev: false }).map((x) => [x.key, x.value]));
    expect(h["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(h["Content-Security-Policy"]).not.toContain("unsafe-eval");
    expect(h["Referrer-Policy"]).toBeDefined();
    expect(h["Permissions-Policy"]).toBeDefined();
  });
});
