import type { NextConfig } from "next";

import { parseEnv } from "./lib/env";
import { MAX_RESOURCE_FILE_BYTES, UPLOAD_TIMEOUT_MS } from "./lib/limits";
import { securityHeaders } from "./lib/security-headers";

const env = parseEnv(process.env);

const nextConfig: NextConfig = {
  // Enables forbidden() and app/forbidden.tsx for the admin role gate.
  experimental: {
    authInterrupts: true,
    // How long a forwarded /api request may wait for the backend. The default of 30 s cuts off
    // large uploads while the backend is still sending them to storage.
    proxyTimeout: UPLOAD_TIMEOUT_MS,
    // Next forwards only the first 10 MB of a body by default. Room for the largest file plus
    // the multipart wrapping around it.
    proxyClientMaxBodySize: MAX_RESOURCE_FILE_BYTES + 1024 * 1024,
  },
  async rewrites() {
    // Same-origin API: the browser never learns the backend URL. Skipped when MSW answers calls.
    if (env.apiMock || !env.backendOrigin) return [];
    return [{ source: "/api/:path*", destination: `${env.backendOrigin}/api/:path*` }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders({ dev: process.env.NODE_ENV !== "production" }),
      },
    ];
  },
};

export default nextConfig;
