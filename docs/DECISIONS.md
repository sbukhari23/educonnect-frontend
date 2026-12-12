# DECISIONS
Format: date · decision · why. Close a C-/Q- line by moving it to Decisions with the answer and who gave it.

## Decisions
- 2026-12-08 · Tailwind v3, reusing docs/design/tailwind.config.ts and tokens.css as-is · handoff was built for v3
- 2026-12-08 · Frontend develops against MSW mocks behind NEXT_PUBLIC_API_MOCK until each backend phase exists · backend is built in parallel
- 2026-12-08 · SRS wins over screen images. Known image mismatches (S-22 downvote is now correct, see 2026-12-09): S-25 file list and optional fields (FR-043); S-37 course OR topic (FR-070); S-02 no affiliation step (FR-004 deferred); S-42 thresholds from the API (FR-089) · SRS v1.0
- 2026-12-08 · Yellow TBD notes in screen images are design notes, not UI · user decision
- 2026-12-08 · Limits: title 5–200, body ≤ 20,000, message ≤ 2,000, bio ≤ 1,000 chars; 5 failed logins → 15-min lock; 30-min idle timeout; 72-h mentorship request expiry; 50 AI requests per user per day · SRS/SDS; mirror the backend's limits.ts once synced
- 2026-12-08 · SRS and SDS added as Markdown reference copies in docs/specs · quick grep access; Word files stay official
- 2026-12-09 · Plan revision 2: frontend MVP mirrors the backend MVP (auth without email verification, communities, Q&A, resources, search); everything else is post-MVP behind lib/features.ts flags · Hassan's backend implementation_plan.md
- 2026-12-09 · Auth = Better Auth cookie sessions via the Better Auth React client; browser calls go through a same-origin Next.js rewrite (/api/* → BACKEND_ORIGIN) so cookies are first-party; no tokens in JS storage · replaces old Q-1 (token storage) · backend uses Better Auth
- 2026-12-09 · Content publishes immediately in the MVP; no held state · backend MVP deviation 2
- 2026-12-09 · Node 22 and Zod 4, matching the backend · shared conventions
- 2026-12-09 · API contract is synced read-only from a sibling clone ../educonnect-backend (routes, Zod schemas, constants), recording the backend commit · avoids guessing and drift

- 2026-12-09 · SRS conformed to the backend MVP: votes +1/−1, changeable and removable, not on own answers (FR-029, FR-030, BR-3, NFR-27); no ZIP (FR-044, TBD-4); closed or locked questions refuse answers (FR-026); EIR-16 names Better Auth. Email verification and post-MVP text unchanged · user decision

- 2026-12-09 · CI builds once with NEXT_PUBLIC_API_MOCK=1; Playwright reuses the build when E2E_PREBUILT=1 · workflow not yet run on GitHub
- 2026-12-09 · Env: BACKEND_ORIGIN falls back to http://localhost:4000 outside production and is required in production unless NEXT_PUBLIC_API_MOCK=1; `typecheck` sets the mock flag because `next typegen` runs with NODE_ENV=production · CSP keeps script-src unsafe-inline (Next hydration) until a nonce proxy is added; camera/microphone blocked until post-MVP session rooms
- 2026-12-09 · e2e (mocks) runs against `next build` + `next start` with NEXT_PUBLIC_API_MOCK=1; `pnpm e2e:live` sets E2E_LIVE=1 and runs only e2e/live against `next dev` · cross-env added for Windows
- 2026-12-09 · vitest-axe runs with color-contrast off (jsdom has no layout); contrast is checked by @axe-core/playwright in e2e
- 2026-12-09 · Import order uses eslint-plugin-simple-import-sort · eslint-plugin-import 2.32 (bundled in eslint-config-next) crashes on ESLint 10 for import/order
- 2026-12-09 · e2e and e2e:live scripts are added in P1.5, not P1.3 · they need Playwright; Vitest was pulled into P1.3 so the arbitrary-values test can run
- 2026-12-09 · Fonts: next/font Inter and JetBrains Mono set --font-inter/--font-jetbrains-mono; globals.css re-points --font-sans/--font-mono after tokens.css so tokens.css stays untouched · tokens.css is generated from Figma
- 2026-12-09 · Scaffold versions: Next.js 16.5.1, React 19.3.1, TypeScript 5, ESLint 10, pnpm 12.18 (Node 22 pinned in .nvmrc, runs on local Node 24) · create-next-app defaults; scaffolded in a temp folder and copied because the repo already held README/CLAUDE/CONTEXT; `docs` excluded from tsconfig, typecheck runs `next typegen` first (LayoutProps)
- 2026-12-12 · SRS and SDS finalised (v1.0, December 2026); backend follows them. Password hashing stays bcrypt or Argon2 (NFR-14): Better Auth must be configured with one of them; credentials live in auth_account (SDS Table 5.3, Figure 5.2) · closes C-7

## Conflicts (raise with Hassan)
- C-4 · Terms acceptance: SDS stores terms version and time; backend adds only role and status. Frontend shows the checkbox; ask if the backend records it
- C-5 · MVP drops email verification and moderation (FR-003, BR-1, SS-9). Frontend follows; SRS stays the full target
- C-6 · No endpoint for recent/unanswered questions across a user's courses; MVP Home shows My Courses and search. Ask for a feed endpoint


## Open questions
- Q-2 · Backend origins per environment (local port, Render URL) for BACKEND_ORIGIN
- Q-3 · Better Auth settings: basePath (default /api/auth?), trustedOrigins to include frontend local/preview/production origins, password reset email link must open the frontend /reset-password?token=
- Q-4 · Error codes and HTTP status for lockout (with time left?), suspended account, AI quota exceeded, not a member, duplicate code
- Q-5 · Pagination style (page/limit or cursor) and parameter names for lists
- Q-6 · Post body format: plain Markdown text stored as-is? (frontend renders sanitised Markdown)
- Q-7 · Search response must say which mode ran (semantic or keyword) and why (AI unavailable or quota used), ideally with remaining quota
