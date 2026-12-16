/** Security headers for every route. Pure function so it can be unit-tested. */
export function securityHeaders(opts: { dev: boolean }): { key: string; value: string }[] {
  // Signed preview links for uploaded files point at the backend's Supabase Storage.
  const storage = "https://*.supabase.co";
  const csp = [
    "default-src 'self'",
    // Next.js inlines hydration scripts; a nonce-based policy needs a proxy and can replace this later.
    `script-src 'self' 'unsafe-inline'${opts.dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${storage}`,
    `media-src 'self' blob: ${storage}`,
    `frame-src 'self' blob: ${storage}`,
    "font-src 'self'",
    `connect-src 'self'${opts.dev ? " ws:" : ""}`,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  return [
    { key: "Content-Security-Policy", value: csp },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    // Camera and microphone are only needed for study-session rooms (post-MVP).
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ];
}
