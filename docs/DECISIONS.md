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
- 2026-12-12 · API synced from backend 073679c: auth base path is /api/v1/auth; lists use page/limit (max 50) with meta {page, limit, total} · closes Q-5; see docs/api/CONTRACT.md
- 2026-12-12 · Errors: app routes use {success:false, error:{code,message,details}}; Better Auth routes return {message, code?}; 429 = lockout, 403 = suspended or not a member, 409 = duplicate code · closes Q-4 for built routes (AI quota comes with Phase 5)
- 2026-12-12 · Password reset (FR-009) moves behind a flag until the backend enables it (its DEC-04) · follows C-8
- 2026-12-12 · MVP has no email verification (backend DEC-04) and publishes content at once, keeping post.status for moderation later (DEC-05); SRS FR-003, BR-1 and SS-9 remain the full target · closes C-5
- 2026-12-12 · Backend DEC-07/DEC-08: files are private, previewed and downloaded by signed URL (300 s, so refresh on expiry); app routes use the success/error envelope, Better Auth routes do not · frontend follows
- 2026-12-12 · Backend trusts and allows one origin, CORS_ORIGIN, default http://localhost:3000 (setup.md) · run the frontend on port 3000 against a local backend
- 2026-12-14 · Backend d80a7db: post bodies are stored as sent (trimmed); the client renders Markdown and sanitises · closes Q-6

- 2026-12-14 · /dev/components is 404 in production builds unless ENABLE_DEV_GALLERY=1 (set by CI and Playwright only) · e2e axe review needs it on a `next start` build

- 2026-12-14 · Added a `passwordReset` flag to lib/features.ts (not in plan 06 list); /forgot-password and /reset-password are 404 while it is off · follows C-8

- 2026-12-14 · Guards use Next 16 `proxy.ts` (plan says middleware.ts) and experimental `authInterrupts` for `forbidden()`; better-auth added now for `getSessionCookie` and sign-out, session hooks stay in P4.3
- 2026-12-14 · In mock mode the session is a fake `better-auth.session_token` cookie (lib/auth/mock.ts) set by buttons on /login, until MSW (P4.5) and S-05 (P5.1) exist

- 2026-12-14 · tailwind.config.ts gains widths `rail` (80px) and `sidebar` (256px); sidebar is an icon-and-label rail at 768–1279 and full at 1440 · the 4-px spacing scale has no such values

- 2026-12-14 · MSW 3 (current release) instead of 2; `?mock=quota|fallback` come with the search mocks

- 2026-12-14 · Display, h1 and h2 are weight 600: the screen images show them bold, the design token file omits the weight
- 2026-12-14 · S-02 offers "Peer Mentor" without "(needs verification)": verification is post-MVP
- 2026-12-14 · S-07 shows the reason from the log in answer only; no date, appeal button or support address, because the backend provides none
- 2026-12-14 · Terms, Privacy and Guidelines are draft text written for the MVP and labelled as a draft; the team must review them

- 2026-12-15 · Course pages use the code in the address (/c/CS-212) but the API only gets a course by id, so the code is looked up in My courses (status all), then in the course search. Ask Hassan for GET by code; the page shows "Not found" for an archived course the user never joined

- 2026-12-15 · Resource and search screens and mocks use PROVISIONAL shapes (docs/api/CONTRACT.md) so the UI can be finished before the backend exists; Q-9 stays open until Hassan defines them. Mock switches: ?mock=quota, fallback, uploadfail

- 2026-12-15 · ResourcePreview uses <img> with an eslint-disable for @next/next/no-img-element: previews come from short-lived signed URLs that next/image cannot optimise

- 2026-12-15 · Synced search to backend 9d9127a (real shape, 2-300 chars, mode keyword_fallback, backend notice text shown). Q-7 answered. Resources stay provisional and hidden against the real backend (features.resources) until its Phase 6 exists; they are on with mocks

## Conflicts (raise with Hassan)
- C-4 · NFR-35 requires recording the accepted Terms/Privacy version and time (SDS terms_version, terms_accepted_at); backend records neither and has no plan for it. Frontend keeps the checkbox
- C-6 · No endpoint for recent/unanswered questions across a user's courses; MVP Home shows My Courses and search. Ask for a feed endpoint
- C-8 · SRS FR-009 password reset is deferred by the backend (DEC-04); the frontend hides it behind a flag. Waiting for the team to confirm it stays post-MVP
- C-9 · Security and doc mismatches found in the backend review (role self-escalation, scrypt instead of bcrypt/Argon2, and others): see docs/BACKEND_SYNC_REPORT.md

- 2026-12-16 · Resources synced to backend 7888189 and the features.resources flag removed (MVP); delete is uploader-only as in the backend; CSP allows https://*.supabase.co for previews · Phase 6 exists

- 2026-12-16 · "My courses" nav item opens /my-courses (phone tab too); Browse courses stays in the sidebar and as a button on that page · user request

- 2026-12-16 · Admin Unarchive button on mock data only; ask Hassan for the unarchive route and add it to the SRS (FR-024) · user request

- 2026-12-16 · Font is Google Sans; shadcn/ui adopted as styling and tokens inside our existing components (same APIs); 44px minimum targets kept · user request
- 2026-12-16 · Added remark-gfm so pasted addresses become links; all post links open in a new tab; edit, delete and thread controls sit in a three-dot menu · user request
- 2026-12-16 · Answer and question editor is Tiptap with live formatting; storage stays Markdown so the backend is unchanged; Write/Preview tabs removed; comments keep the plain box · user request

## Open questions
- Q-2 · Backend URL on Render for BACKEND_ORIGIN (still TBD in backend setup.md; local is http://localhost:4000)
- Q-3 · CORS_ORIGIN is a single origin and is the only trusted origin: how will Vercel preview URLs be allowed?
- Q-7 (ANSWERED 9d9127a: mode, fallbackReason, notice and aiQuota are in `data`) · Search response must say which mode ran (semantic or keyword) and why (AI unavailable or quota used), ideally with remaining quota
- Q-8 · Can auth errors carry stable codes (lockout, suspended) and the remaining lockout time? Today only the HTTP status and English message
- Q-9 (ANSWERED 7888189: resource routes and shapes built; see CONTRACT.md) · Resource routes and response shapes
- 2026-12-17 · Added a `hero` type size (48/56) for the landing headline on wide screens, and a new S-01 layout (hero with example thread) · user asked for a stronger first impression; Figma not updated
- 2026-12-17 · Signed-in non-members can open any course and read its questions and resources; posting, voting and uploading stay member-only · user request; matches backend 22513dd
