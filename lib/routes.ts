// MVP route map (docs/plan/06-shells.md). Post-MVP routes are added with their features.
export const routes = {
  landing: "/",
  register: "/register",
  login: "/login",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  suspended: "/suspended",
  legal: (doc: LegalDoc) => `/legal/${doc}`,
  home: "/home",
  search: "/search",
  myCourses: "/my-courses",
  communities: "/c",
  community: (code: string) => `/c/${encodeURIComponent(code)}`,
  ask: (code: string) => `/c/${encodeURIComponent(code)}/ask`,
  question: (code: string, id: string) =>
    `/c/${encodeURIComponent(code)}/q/${encodeURIComponent(id)}`,
  resources: (code: string) => `/c/${encodeURIComponent(code)}/resources`,
  upload: (code: string) => `/c/${encodeURIComponent(code)}/resources/upload`,
  resource: (code: string, id: string) =>
    `/c/${encodeURIComponent(code)}/resources/${encodeURIComponent(id)}`,
  adminCommunities: "/admin/communities",
} as const;

export const legalDocs = {
  terms: "Terms of use",
  privacy: "Privacy policy",
  guidelines: "Community guidelines",
} as const;

export type LegalDoc = keyof typeof legalDocs;

/** Path prefixes that need a signed-in user. */
const protectedPrefixes = ["/home", "/search", "/my-courses", "/c", "/admin"];

export function isProtectedPath(pathname: string) {
  return protectedPrefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Where to go after log in. Only paths on this site are accepted. */
export function safeNext(next: string | null | undefined, fallback: string = routes.home) {
  if (!next?.startsWith("/")) return fallback;
  // "//host" and "/\host" leave the site.
  if (next.startsWith("//") || next.includes("\\") || /[\u0000-\u001f]/.test(next)) {
    return fallback;
  }
  return next;
}
