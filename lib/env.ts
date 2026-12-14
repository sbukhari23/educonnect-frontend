import { z } from "zod";

const flag = z.enum(["0", "1"]).default("0");

const schema = z.object({
  // Server only. Origin of the Express API; /api/* is rewritten to it. Not needed when mocks are on.
  BACKEND_ORIGIN: z.url().optional(),
  // Public. "1" = MSW answers API calls in the browser and the rewrite is skipped.
  NEXT_PUBLIC_API_MOCK: flag,
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
});

export type Env = {
  backendOrigin: string | undefined;
  apiMock: boolean;
  appUrl: string;
};

/** Validate a raw environment object. Throws one readable error listing every problem. */
export function parseEnv(source: Record<string, string | undefined>): Env {
  const clean = Object.fromEntries(Object.entries(source).filter(([, v]) => v !== ""));
  const result = schema.safeParse(clean);
  if (!result.success) {
    const lines = result.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`);
    throw new Error(`Invalid environment:\n${lines.join("\n")}`);
  }
  const { NEXT_PUBLIC_API_MOCK, NEXT_PUBLIC_APP_URL } = result.data;
  // Outside production a missing backend falls back to the local backend port, so dev, typecheck and tests need no .env.
  const BACKEND_ORIGIN =
    result.data.BACKEND_ORIGIN ??
    (source.NODE_ENV === "production" ? undefined : "http://localhost:4000");
  const apiMock = NEXT_PUBLIC_API_MOCK === "1";
  if (!apiMock && !BACKEND_ORIGIN) {
    throw new Error(
      "Invalid environment:\n  BACKEND_ORIGIN: required unless NEXT_PUBLIC_API_MOCK=1 (see .env.example)",
    );
  }
  return {
    backendOrigin: BACKEND_ORIGIN?.replace(/\/+$/, ""),
    apiMock,
    appUrl: NEXT_PUBLIC_APP_URL.replace(/\/+$/, ""),
  };
}
