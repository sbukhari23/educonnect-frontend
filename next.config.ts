import type { NextConfig } from "next";

import { parseEnv } from "./lib/env";
import { securityHeaders } from "./lib/security-headers";

const env = parseEnv(process.env);

const nextConfig: NextConfig = {
  // Enables forbidden() and app/forbidden.tsx for the admin role gate.
  experimental: { authInterrupts: true },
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
