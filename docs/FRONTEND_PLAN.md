# EduConnect Frontend: Build Plan for Claude Code (revision 2)

Repo: https://github.com/sbukhari23/educonnect-frontend · Backend: `educonnect-backend` (separate repo, Hassan)
Behaviour sources: `docs/specs/SRS.md`, `docs/specs/SDS.md` (reference copies of v1.0) and the backend MVP plan (`educonnect-backend/docs/implementation_plan.md`). Looks: `docs/design/` (Figma exports).

Revision 2 (2026-12-09) aligns the plan with the backend MVP: Better Auth cookie sessions, no email verification, direct publishing, and an MVP limited to auth, communities, Q&A, resources and search. Everything else is post-MVP and is built only after the MVP release.

## How to use this file

- Claude Code never reads this whole file. It reads `CLAUDE.md`, then `CONTEXT.md`, then the next task in `docs/TRACKER.md`, then the one split file in `docs/plan/` that the task cites.
- After editing this file, re-split it with the script in `docs/plan/00-bootstrap.md` and commit both.
- Order of authority when sources disagree: the backend's actual MVP behaviour for MVP features (log the conflict) → SRS → SDS → screen images. Never silently pick; write a line in `docs/DECISIONS.md`.

<!-- split: docs/plan/00-bootstrap.md -->
## 0. Bootstrap (done) and maintenance

P0 is complete: plan, context files, tracker files, design inputs (`docs/design/`) and spec copies (`docs/specs/`) are in the repo.

**Re-split after editing `docs/FRONTEND_PLAN.md`** (run from the repo root):

```bash
node -e "const fs=require('fs'),p=require('path');const t=fs.readFileSync('docs/FRONTEND_PLAN.md','utf8');const s=t.split(/<!-- split: (.+?) -->\n/);for(let i=1;i<s.length;i+=2){fs.mkdirSync(p.dirname(s[i]),{recursive:true});fs.writeFileSync(s[i],s[i+1].trim()+'\n');}console.log((s.length-1)/2,'files');"
```

**Sibling backend clone (read-only).** Each developer clones both repos side by side:

```
<any folder>/educonnect-frontend
<any folder>/educonnect-backend
```

Claude Code may read `../educonnect-backend` only to sync the API contract (section 3.4). It never edits, commits or runs migrations there. If the folder is missing, it asks for the contract detail instead of guessing.

<!-- split: docs/plan/01-templates.md -->
## 1. File templates (current versions; keep the repo files in sync with these)

### 1.1 `CLAUDE.md`

```markdown
# EduConnect frontend: rules for Claude Code

Next.js (App Router) + TypeScript strict + Tailwind v3 web client for EduConnect, a course-based peer-learning platform. Backend: separate Express 5 API with Better Auth (Hassan), at `../educonnect-backend` (read-only for you). This repo is frontend only.

## Session start (in order, then stop reading)
1. `CONTEXT.md` (whole file, short).
2. `docs/TRACKER.md`: first `[~]` task, else first `[ ]` task whose dependencies are met. Note the plan file it cites.
3. That ONE plan file in `docs/plan/`; only the task's section (grep / line ranges).
4. Screen task: `grep "S-xx" docs/design/SCREENS.md` + the matching `docs/design/UI_Specification.md` section + the screen PNG(s). Only the MVP parts listed in the task apply.
5. API detail: `docs/api/CONTRACT.md` (grep the route group). If a route is DRAFT or missing, sync it from `../educonnect-backend` per plan 3.4.
6. Behaviour unclear: `grep -n "FR-0xx" docs/specs/SRS.md`, read only those lines. Never load a whole spec.
7. `docs/DECISIONS.md` only when the task touches a conflict (`C-`) or question (`Q-`) id (grep).
Then state in one line which task you are starting, and start.

## Token rules
- Never read folders "for context", never re-read a file this session, never print file contents back.
- grep/rg + line ranges. Never open node_modules, .next, lockfiles, coverage, or the backend's node_modules/dist.
- Run only tests for files you changed; full suite at phase ends.
- Library docs: when first using an API of Next.js, Better Auth, TanStack Query, MSW or Tailwind v3 (or on an unexpected error), check current docs (Context7 if available). Do not rely on memory for version-specific APIs.
- Replies: what changed, what's next, what needs a human. No recaps.

## Code rules
- Design tokens only (Tailwind theme classes). No raw hex, no arbitrary values, 4-px spacing scale.
- Reuse `components/ui`; new primitives go there.
- Auth only via `lib/auth/client.ts` (Better Auth client). Other API calls only via `lib/api/client.ts`; server state via TanStack Query hooks in `features/<area>/api.ts`.
- Browser calls go to same-origin `/api/...` (Next.js rewrite to the backend). Never hard-code the backend URL in components.
- Never invent an endpoint, field, error code or limit. Mirror them from the backend into `docs/api/CONTRACT.md`, `lib/api/types.ts`, `lib/api/error-codes.ts`, `lib/limits.ts`, recording the backend commit synced from.
- Features outside the MVP stay hidden behind `lib/features.ts` flags; no dead links in navigation.
- Forms: React Hook Form + Zod 4; every field has a label and an error message; drafts of long text autosave.
- Every screen ships default, loading, empty, error and success states plus its extra states.
- Accessibility: semantic HTML, visible focus, targets >= 44 px, status never by colour alone, dialogs trap focus and close on Esc.
- Copy: no university names in UI text; label AI-derived results; plain language.
- Conflicts between sources: follow the order in the plan header and log a `C-` line in DECISIONS.md.

## Git identity
Commits and pushes carry only the repo owner's git identity (the existing `git config user.name`/`user.email`; never change it or pass `--author`). No Claude attribution anywhere: no `Co-Authored-By` trailers, no "Generated with Claude" lines, in commits, PR descriptions or code comments.

## Never
Edit the backend repo; commit secrets or `.env*` (except `.env.example`); push, merge or force-push without the user's approval; delete or skip tests to pass; disable lint/type rules without a DECISIONS line; build post-MVP features before P9 unless the user asks.

## End of every task
1. typecheck + lint + related tests pass.
2. TRACKER status (`[x]`, or `[!] reason`); CONTEXT.md only if a fact changed; one LOG line.
3. Commit on the task branch with a conventional message. Do not push; tell the user it is ready. Stop.
```

### 1.2 `CONTEXT.md` (max 60 lines; rewrite, don't append)

```markdown
# CONTEXT (read first every session)
Updated: <date> after <task id>

## Status
Phase: <P#> · Next task: <id> · Blocked: <ids or none>
Backend MVP progress (from Hassan's progress.md, as last checked <date>): P1 done · P2 auth <status> · P3 communities <status> · P4 Q&A <status> · P5 search <status> · P6 resources <status>

## Stack
Next.js App Router · React · TS strict · Tailwind v3 (tokens.css) · Better Auth client · TanStack Query · RHF + Zod 4 · Radix primitives · MSW · Vitest + Testing Library · Playwright + axe · pnpm · Node 22

## Architecture in one line
Browser → same-origin /api/* (Next rewrite) → Express /api/v1/* and Better Auth /api/v1/auth/* (cookie session). MSW replaces the backend when NEXT_PUBLIC_API_MOCK=1.

## Where things are
app/(public) app/(workspace) app/(admin) · components/ui · components/layout · features/<area>/ · lib/api · lib/auth · lib/features.ts · lib/limits.ts · mocks/ · docs/plan · docs/design · docs/specs · docs/api/CONTRACT.md

## Run
pnpm dev · pnpm typecheck · pnpm lint · pnpm test · pnpm e2e (mocks) · pnpm e2e:live (local backend) · BACKEND_ORIGIN in .env.local

## Built so far
<one line per finished area>

## Open conflicts / questions (details in DECISIONS.md)
<ids only>
```

### 1.3 Tracker, decisions, log, issues

- `docs/TRACKER.md`: `[ ]` todo, `[~]` in progress, `[x]` done, `[!]` blocked (+ reason). One line per task. Task list in section 2. Lines may carry `needs: B-P3` (backend phase) or `needs: P4.3` (frontend task).
- `docs/DECISIONS.md`: one line each, `date · decision · why`. Sections: Decisions, Conflicts (`C-n`), Open questions (`Q-n`). Close a C/Q by moving it to Decisions with the answer and who gave it.
- `docs/LOG.md`: `date · done · next · human needed`; keep the last 15 lines, fold older ones into one summary line.
- `docs/ISSUES.md`: `id · screen/area · severity 0–4 · description · status`; mark `fixed`, never delete.

### 1.4 `.claude/settings.json`

```json
{
  "permissions": {
    "deny": [
      "Read(./node_modules/**)", "Read(./.next/**)", "Read(./coverage/**)",
      "Read(./playwright-report/**)", "Read(./test-results/**)", "Read(./pnpm-lock.yaml)",
      "Read(./.env)", "Read(./.env.*)",
      "Read(../educonnect-backend/node_modules/**)", "Read(../educonnect-backend/dist/**)",
      "Read(../educonnect-backend/.env)", "Read(../educonnect-backend/.env.*)",
      "Edit(../educonnect-backend/**)", "Write(../educonnect-backend/**)"
    ]
  },
  "includeCoAuthoredBy": false
}
```

<!-- split: docs/plan/02-tasks.md -->
## 2. Task list (docs/TRACKER.md)

`B-Pn` = backend phase n in Hassan's progress file (B-P2 auth, B-P3 communities, B-P4 Q&A, B-P5 search, B-P6 resources). A "Wire" task can start only when its backend phase is done; until then mark it `[!] waiting B-Pn`.

```markdown
# TRACKER
## P0 Bootstrap → 00-bootstrap.md
- [x] P0.1–P0.9 Docs, context system, design inputs, specs
- [x] P0.10 Plan revision 2 (backend MVP alignment)
## P1 Scaffold and tooling → 04-scaffold.md
- [ ] P1.1 Next.js app (TS, App Router, ESLint, pnpm, Node 22)
- [ ] P1.2 Tailwind v3 + tokens.css + fonts
- [ ] P1.3 Lint, format, strict TS, aliases, scripts, no-arbitrary-values check
- [ ] P1.4 Vitest + Testing Library + vitest-axe
- [ ] P1.5 Playwright + axe (mock and live projects)
- [ ] P1.6 Env validation + /api rewrite to BACKEND_ORIGIN + security headers
- [ ] P1.7 GitHub Actions CI
- [ ] P1.8 Vercel project (human step) → docs/DEPLOY.md
## P2 UI kit → 05-ui-kit.md
- [ ] P2.1 /dev/components gallery (dev only)
- [ ] P2.2 Button, IconButton, Link
- [ ] P2.3 Form fields: Text, Password, Textarea (with counter), Select, Checkbox, Radio, Switch, Field error
- [ ] P2.4 Feedback: Inline alert, Toast, Banner, Badge, Status chip, AI label
- [ ] P2.5 Display: Card, Avatar, Tag, Empty state, Skeleton, Spinner, Progress bar
- [ ] P2.6 Overlays and navigation: Dialog, Confirm dialog, Sheet, Popover, Menu, Tabs, Breadcrumbs, Pagination/Load more
- [ ] P2.7 Domain: File dropzone, Vote control, Markdown editor + safe renderer
- [ ] P2.8 Kit review (a11y, 360 px, dark)
## P3 Shells and routing → 06-shells.md
- [ ] P3.1 Route map, feature flags (lib/features.ts)
- [ ] P3.2 Public shell
- [ ] P3.3 Workspace shell (MVP navigation)
- [ ] P3.4 Admin shell
- [ ] P3.5 Route guards (middleware cookie check + server session check), role gate
- [ ] P3.6 Loading, error, not-found, offline and "server waking" states
## P4 Data layer → 07-data.md
- [ ] P4.1 docs/api/CONTRACT.md: conventions + all MVP route groups (synced from backend where built, DRAFT otherwise)
- [ ] P4.2 lib/api client, ApiError, error-codes, limits
- [ ] P4.3 Better Auth client + session hooks
- [ ] P4.4 TanStack Query setup, keys, invalidation map
- [ ] P4.5 MSW handlers + seed data for all MVP groups, state switches
- [ ] P4.6 Upload helper with progress, cancel and retry
## P5 MVP Auth → 08-mvp-features.md (needs B-P2 to wire)
- [ ] P5.1 Build S-01 Landing, S-02 Register, S-05 Log in, S-07 Suspended, S-08 Legal (mocks)
- [ ] P5.2 Wire auth to backend; e2e live: register → log in → log out; lockout; 401/403 handling
## P6 MVP Communities → 08-mvp-features.md (needs B-P3 to wire)
- [ ] P6.1 Build S-17 Browse, S-18 Community home (Q&A and Resources tabs), My Courses in nav, S-14 Home (MVP)
- [ ] P6.2 Build admin communities: create, edit, archive (S-47 communities tab)
- [ ] P6.3 Wire communities + admin; e2e live
## P7 MVP Q&A → 08-mvp-features.md (needs B-P4 to wire)
- [ ] P7.1 Build S-20 Question list (sort, unanswered filter)
- [ ] P7.2 Build S-21 Ask question (draft autosave, limits)
- [ ] P7.3 Build S-22 Thread: answers, comments, votes, accept, edit/delete, closed/locked state
- [ ] P7.4 Wire Q&A; e2e live
## P8 MVP Resources and Search → 08-mvp-features.md (needs B-P6, B-P5 to wire)
- [ ] P8.1 Build S-24 Resource library (type filter)
- [ ] P8.2 Build S-25 Upload (two-step, progress, retry keeps metadata)
- [ ] P8.3 Build S-26 Resource detail (preview, download, edit/delete own)
- [ ] P8.4 Build S-15 Search + S-16 No results (semantic/keyword mode banner, quota message, filters)
- [ ] P8.5 Wire resources; e2e live
- [ ] P8.6 Wire search; e2e live incl. keyword fallback
## PQ MVP quality and release → 10-quality-release.md
- [ ] PQ.1 E2E smoke flow (backend plan section 5) against local backend
- [ ] PQ.2 Accessibility audit (axe + keyboard + screen reader spot check)
- [ ] PQ.3 Performance (Lighthouse, bundle budgets)
- [ ] PQ.4 Responsive sweep 360 / 768 / 1440
- [ ] PQ.5 Security review
- [ ] PQ.6 Requirement trace (MVP FRs)
- [ ] PQ.7 Production deploy (Vercel + Render + Supabase), smoke test, tag v0.1.0-mvp
## P9 Post-MVP (only after PQ.7, one area at a time, each needs its backend phase) → 09-post-mvp.md
- [ ] P9.1 Email verification S-03, S-04, password reset S-06 + affiliation (when backend adds them)
- [ ] P9.2 Profiles, onboarding, settings S-09 to S-13
- [ ] P9.3 Community requests S-19; Q&A extras: verification badge, attachments, similar questions, AI summary, auto-tags
- [ ] P9.4 Moderation for authors S-23, report/block/appeal S-43
- [ ] P9.5 Study groups and sessions S-27 to S-34
- [ ] P9.6 Mentorship S-35 to S-39
- [ ] P9.7 Messages and notifications S-40, S-41 (Socket.IO)
- [ ] P9.8 Reputation S-42
- [ ] P9.9 Admin: dashboard, moderation, verification, users, rules, audit S-44 to S-48
```

<!-- split: docs/plan/03-backend.md -->
## 3. Backend alignment (read for any data, auth or wiring task)

### 3.1 MVP scope (frontend mirrors the backend MVP)

| Area | In MVP | Not in MVP (hidden by flags) |
| --- | --- | --- |
| Auth | Register as Student or Peer Mentor (active at once, no email verification), log in, log out, 30-min idle expiry, 5-failure 15-min lockout, suspended message | Password reset, email verification, affiliation, profiles, privacy, onboarding, settings, account deletion |
| Communities | Browse/search active courses with member counts, details, join/leave, My Courses, member-only posting; Admin create/edit/archive | Community requests |
| Q&A | Ask, answer, comment, vote up or down on answers (change or remove; not own), one accepted answer, author edit (edited badge) and delete, sort recent/votes, unanswered filter | Verification badges, attachments, similar-question check, AI summary/tags, reporting |
| Resources | Two-step upload ≤ 25 MB (PDF, DOCX, PPTX, TXT, PNG, JPEG, MP4), retry keeps metadata, list with type filter, preview and download by signed URL, edit/delete own | Similar-file warning, topic collections, status notifications |
| Search | Semantic search (questions, answers, resources) with course and type filters; keyword fallback when AI is unavailable or the 50/day quota is used | Summaries, suggestions of peers or groups |
| Everything else | — | Groups, sessions, mentorship, chat, notifications, reputation, moderation, admin beyond communities |

Content is published at once in the MVP (no held state). Posts and resources still carry `status` so the held state can return later.

### 3.2 Auth model

- Better Auth with database sessions in an httpOnly cookie. No JWT or tokens in JavaScript; nothing auth-related goes in localStorage.
- **Same-origin proxy**: `next.config` rewrites `/api/:path*` → `${BACKEND_ORIGIN}/api/:path*`. The browser only talks to the frontend origin, so the session cookie is first-party (avoids Safari/Firefox third-party cookie blocking) and CORS is not needed for browser calls. Backend `trustedOrigins` must include the frontend origins (local, preview, production) — Q-3.
- Client: `createAuthClient` from `better-auth/react` in `lib/auth/client.ts` with `inferAdditionalFields` for `role` and `status`. Set `basePath: "/api/v1/auth"`. Use its `signUp.email`, `signIn.email`, `signOut`, `useSession`. No password reset in the MVP (backend does not enable it).
- Guards: `middleware.ts` only checks for the session cookie (`getSessionCookie` from `better-auth/cookies`) and redirects to `/login?next=`. Real checks happen server-side: a server helper calls `/api/v1/auth/get-session` with the incoming cookie for layouts that need the user and role. The backend enforces everything; UI gating is only for clarity.
- Expiry: call `get-session` from the client while the user is active (it is the only route that renews the cookie). On any 401 from the API, clear the query cache, keep form drafts (autosaved), and go to `/login?reason=expired&next=…`. No client idle timer in the MVP.
- Lockout and suspension: Better Auth errors carry `message` (no envelope): 429 = locked for 15 minutes, 403 = suspended → `/suspended` (see CONTRACT.md).
- Password reset (FR-009) is post-MVP: keep `/forgot-password` and `/reset-password` behind a `lib/features.ts` flag with no link to them (C-8).

### 3.3 API conventions (fill from the backend; mark each line CONFIRMED when checked)

- Base: `/api/v1` for app routes, Better Auth under `/api/v1/auth`.
- Envelope: success and error shapes from `src/utils/api-response.ts`; error codes from `src/constants/error-codes.ts`; limits from `src/constants/limits.ts`; messages from `src/constants/messages.ts` (do not copy wording blindly; UI copy follows `docs/design/A11Y_CONTENT.md`).
- IDs are UUIDs. Times are UTC ISO strings; display in the user's local time.
- Pagination, sorting and filter parameter names: copy exactly from the route schemas (Q-5).
- Validation errors: map field-level details onto form fields; unknown errors show a generic message with a retry.
- `GET /api/v1/health` is used for the "server waking" check (Render free instances sleep).

### 3.4 Contract sync procedure (task P4.1 and every Wire task)

1. In `../educonnect-backend`, read only `src/routes/index.ts` and, for the route group in hand, `src/modules/<module>/*routes*`, `*schema*` (Zod) and the service function that shapes responses. Plus the three `src/constants/` files once.
2. Update the group's section in `docs/api/CONTRACT.md`: method, path, auth/role/membership guard, request (params, query, body), response, errors. Add `Synced from backend <short commit hash> on <date>`.
3. Update `lib/api/types.ts`, the Zod response schemas, `lib/api/error-codes.ts`, `lib/limits.ts` and the MSW handlers to match. Response schemas parse in development and tests, so drift fails loudly.
4. Routes the backend has not built yet stay `DRAFT` with names taken from the backend plan; when they are built, re-sync before wiring.
5. Any mismatch with the SRS goes to DECISIONS.md as a `C-` line for the team; the frontend follows the backend for MVP behaviour unless the user says otherwise.

### 3.5 Known conflicts to raise with Hassan (seed of DECISIONS.md)

- Resolved 2026-12-09 (SRS updated to match the backend): votes are +1 or −1, changeable and removable, not on own answers (FR-029); no ZIP (FR-044); closed and locked questions both refuse new answers (FR-026).
- C-4 Terms: SDS stores terms version and acceptance time; backend user extension adds only role and status. Frontend shows the Terms checkbox; ask whether the backend records it.
- C-5 Email verification and moderation are excluded in the MVP (FR-003, BR-1, SS-9). Frontend follows; the SRS stays as the full target.
- C-6 Home: no endpoint lists recent or unanswered questions across a user's courses. MVP Home shows My Courses and search; ask for a feed endpoint.

<!-- split: docs/plan/04-scaffold.md -->
## 4. Phase 1: Scaffold and tooling

**P1.1** `pnpm create next-app@latest .` → TypeScript, ESLint, App Router, no `src/`, alias `@/*`, **no Tailwind** (added as v3 next). `.nvmrc` 22, `engines.node >=22`. Record Next.js and React versions in DECISIONS.md.

**P1.2** `pnpm add -D tailwindcss@3 postcss autoprefixer`; copy `docs/design/tailwind.config.ts` to the root and `docs/design/tokens.css` to `app/tokens.css`; add `features/**` and `app/**` to `content`; import tokens first in `globals.css`; load Inter and JetBrains Mono with `next/font`; dark mode via `.dark`.

**P1.3** ESLint (next, typescript strict, jsx-a11y, import order), Prettier + Tailwind plugin, `strict` + `noUncheckedIndexedAccess`, scripts `dev build start typecheck lint format test e2e e2e:live check` (`check` = typecheck + lint + format check + test, like the backend's `npm run check`). A test fails on arbitrary Tailwind values in `app/ components/ features/`.

**P1.4** Vitest + jsdom + Testing Library + user-event + vitest-axe; one smoke test.

**P1.5** Playwright: projects `mobile-360` and `desktop-1440` against mocks; a `live` project (`pnpm e2e:live`) against a locally running backend; `@axe-core/playwright`.

**P1.6** `lib/env.ts` (Zod): server `BACKEND_ORIGIN`; public `NEXT_PUBLIC_API_MOCK`, `NEXT_PUBLIC_APP_URL`. `next.config`: rewrite `/api/:path*` to `${BACKEND_ORIGIN}/api/:path*` (skipped when mocks are on), security headers (CSP, frame-ancestors, referrer, permissions). `.env.example` committed.

**P1.7** CI on PR and main: install (pnpm cache) → `check` → build → e2e (mocks). Live e2e is local-only until a shared backend preview exists.

**P1.8** Human: Vercel project, env vars per environment, branch protection. Claude writes `docs/DEPLOY.md` and marks `[!] needs repo owner` until done.

Done when CI is green and the preview deploy shows a token-styled page.

<!-- split: docs/plan/05-ui-kit.md -->
## 5. Phase 2: UI kit

Source: `docs/design/tokens.css`, `tailwind.config.ts`, the screen PNGs. If the Figma MCP server is connected, the DS file `I7THiExtxZ5Jj0DUXdJEnF` may be read (never edited).

Every component: `components/ui/<Name>.tsx`, a demo on `/dev/components` (404 in production), a test for render, keyboard and axe. Radix for complex behaviour, `class-variance-authority` for variants, `tailwind-merge` for classes. Targets ≥ 44 px; states default, hover, focus-visible, active, disabled, loading, error; light and dark.

Notes:
- **Textarea** shows a live character counter tied to `lib/limits.ts` (title 5–200, body ≤ 20,000).
- **Vote control**: upvote and downvote buttons around the score; pressed state shows the current vote; pressing it again removes the vote; pressing the other switches it; disabled with a reason on own answers; each button has an accessible name and the score is announced.
- **Markdown editor + renderer**: plain textarea with a small toolbar (bold, italic, code, list, link) and a Preview tab; render with a Markdown library and sanitise (no raw HTML). Agree storage format with the backend (plain Markdown text) — Q-6.
- **File dropzone**: keyboard operable; shows accepted types and 25 MB; validates before upload.
- **Status chip**: icon + text, never colour only. **AI label**: "AI-ranked" / "Keyword results" badges for search mode.

P2.8: review `/dev/components` at 360 and 1440, light and dark, axe; log and fix issues before `[x]`.

<!-- split: docs/plan/06-shells.md -->
## 6. Phase 3: Shells and routing

**P3.1 Routes** (MVP rows are built now; the rest are created only in P9):

| Group | MVP routes | Screens |
| --- | --- | --- |
| `(public)` | `/` `/register` `/login` `/forgot-password` `/reset-password` `/suspended` `/legal/[doc]` | S-01, S-02, S-05, S-07, S-08 (S-06 post-MVP) |
| `(workspace)` | `/home` `/search` `/c` `/c/[code]` `/c/[code]/ask` `/c/[code]/q/[id]` `/c/[code]/resources` `/c/[code]/resources/upload` `/c/[code]/resources/[id]` | S-14 to S-18, S-20 to S-22, S-24 to S-26 |
| `(admin)` | `/admin/communities` | S-47 (communities tab) |
| post-MVP | `/register/check-email` `/verify/[token]` `/onboarding/[step]` `/me` `/u/[id]` `/settings` `/c/request` `/groups/**` `/mentors/**` `/mentorships` `/mentor-hub` `/messages/**` `/notifications` `/reputation` `/admin/**` | others |

`lib/features.ts` exports flags (`verification`, `profiles`, `groups`, `mentorship`, `messaging`, `notifications`, `reputation`, `moderation`, `aiSummaries`, `communityRequests`), all `false` for the MVP. Navigation, buttons and tabs read these flags.

**P3.2 Public shell**: logo, Log in / Register, footer links to legal pages.
**P3.3 Workspace shell**: top bar (logo, global search, avatar menu with name, role and Log out); sidebar on desktop: Home, My Courses (expandable), Browse courses, Admin (admins only); bottom tabs on mobile: Home, Courses, Search, Menu. Skip link. Bell, Groups, Mentors and Messages are hidden until their flags turn on.
**P3.4 Admin shell**: distinct "Administrator" header and navigation, link back to the workspace.
**P3.5 Guards**: see 3.2. Admin routes check the role server-side and render 403 otherwise. Suspended → `/suspended`.
**P3.6** `loading.tsx` skeletons, `error.tsx` with retry, `not-found.tsx`, offline banner, and a "Starting the server, this can take up to a minute" state when `/api/v1/health` is slow on first load.

<!-- split: docs/plan/07-data.md -->
## 7. Phase 4: Data layer

**P4.1 CONTRACT.md**: conventions (3.3) + one section per MVP route group: Auth (Better Auth endpoints used), Communities, Q&A, Resources, Search, Health. Follow 3.4. Backend P1 (health, storage) is built; P2 onward may be DRAFT.

**P4.2 `lib/api/client.ts`**: `fetch` to same-origin `/api/v1`, `credentials: 'include'`, JSON, 30 s timeout with AbortController, typed `ApiError { status, code, message, details? }`, one retry for GETs on network errors only, 401 handler (3.2), 429 handler (lockout or AI quota). `lib/api/error-codes.ts` and `lib/limits.ts` mirror the backend constants with a comment naming the source commit.

**P4.3 Auth**: `lib/auth/client.ts` (Better Auth client), `useCurrentUser()` (name, email, role, status), `requireRole` helper for server layouts, sign-out that clears the query cache.

**P4.4 Query**: `QueryClientProvider`, `staleTime` 30 s default, keys in `lib/api/keys.ts`, an invalidation map (e.g. new answer → thread + question list; join → My Courses + community). Optimistic updates only for votes, accept and join/leave, with rollback.

**P4.5 MSW**: handlers per route group in `mocks/handlers/`, shapes from CONTRACT.md, seed data in `mocks/data/` (generic course codes such as CS-212, no university names), includes Better Auth endpoints. State switches by query string `?mock=empty|error|slow|quota|fallback|locked` so every state can be shown and tested.

**P4.6 Upload helper**: `XMLHttpRequest`-based multipart upload (fetch has no upload progress) with progress events, cancel, and retry against the same resource id; validates type and size first using `lib/limits.ts`.

<!-- split: docs/plan/08-mvp-features.md -->
## 8. MVP features (P5 to P8)

### 8.1 Recipe for every Build task
1. Read the screen rows (`SCREENS.md`, `UI_Specification.md`) and PNGs; build only the MVP parts in the task note below; anything else is hidden by flags, not drawn disabled.
2. List states at the top of the PR description.
3. Confirm the route group in CONTRACT.md (DRAFT is fine for Build); MSW handlers exist.
4. Code in `features/<area>/` (`components/`, `hooks/`, `api.ts`, `schemas.ts`); route files stay thin.
5. Tests: schemas and hooks (unit), each state (component + axe), main action (Playwright, mocks).
6. Check 360 and 1440, keyboard only, dark mode.
7. Self-review: FR ids · all states · tokens only · labels, focus, 44 px, Esc · no overflow at 360 · copy rules · errors say what happened and what to do · no console errors.

### 8.2 Recipe for every Wire task
1. Check the backend phase is done (ask the user or read only that phase's section of the backend progress checklist in `../educonnect-backend/docs/`). If not, mark `[!] waiting B-Pn` and pick the next unblocked task.
2. Re-sync the route group (3.4); fix types, schemas and mocks.
3. Run the backend locally (Hassan's README), set `BACKEND_ORIGIN`, run `pnpm e2e:live` for the area. Fix frontend issues; report backend issues to the user as a short list for Hassan (do not work around a backend bug silently).
4. Update CONTEXT.md backend status line.

### 8.3 Task notes (MVP only)

| Task | Build exactly this |
| --- | --- |
| P5.1 | S-01 landing (no sign-up CTA claims about features outside the MVP). S-02 register: name, email, password + strength meter, role Student / Peer Mentor, Terms checkbox; on success the user is signed in and goes to `/c` (choose courses). No affiliation, no email step. S-05 login: generic error with focus; lockout message on HTTP 429. S-06 forgot and reset are post-MVP (C-8): not built, no link on S-05. S-07 suspended. S-08 Terms, Privacy, Guidelines as static pages. |
| P6.1 | S-17 search by name or code, member counts, Join/Open, archived communities not listed. S-18 header with Join/Leave (confirm), member-only Ask and Upload buttons (non-members see "Join to post"), tabs Questions and Resources only. S-14 Home (MVP): greeting, global search, My Courses cards with links, empty state pointing to `/c` (C-6). |
| P6.2 | Admin list of communities with status, create/edit form (code, name, description), archive with confirm; duplicate code error on the field. |
| P7.1 | List with sort Recent / Top voted, Unanswered filter, answer count, accepted marker, edited badge, empty state. |
| P7.2 | Title and body with counters and limits, Markdown preview, autosave draft per course, guidelines link; publishes immediately. No tags, attachments or similar-question panel. |
| P7.3 | Question, answers (sorted accepted first, then score), comments on question and answers, vote up/down with change and remove (not own), accept/change accepted (question author only), edit (edited badge) and delete (confirm) own posts, "not accepting answers" state, answer box autosave. No verify badge, summary or report. |
| P8.1 | Resource list per course with type filter, file icon, size, uploader, date; empty state with Upload for members. |
| P8.2 | Step 1 title, description (optional) → creates the resource; step 2 file pick → upload with progress and cancel; on failure "Retry" keeps step 1 data; success → detail page. Accepted types and 25 MB from `lib/limits.ts`. |
| P8.3 | Preview inline for PDF, images and MP4 via signed URL; other types show a download button; edit metadata and delete (confirm) for the owner; refresh the signed URL when expired. |
| P8.4 | Global and per-course search, type filter (Questions, Answers, Resources), results link to their thread or resource; banner when results are keyword-based ("AI search unavailable" or "Daily AI search limit reached, showing keyword results") — needs the backend to say which mode was used (Q-7); S-16 empty state suggests asking a question in a course. |

<!-- split: docs/plan/09-post-mvp.md -->
## 9. Post-MVP (P9)

Start only after PQ.7. Each P9 task: confirm with the user and Hassan that the backend part exists or is planned, re-sync its contract, turn on its flag, then follow the Build and Wire recipes. Screen notes from revision 1 still apply:

- Verification S-03/S-04: resend with cooldown; expired link → resend.
- Password reset S-06 (FR-009): request always shows the same confirmation; reset asks for the new password twice, then login.
- Profiles S-10 to S-12: per-field visibility; avatar JPG/PNG with crop. Settings S-13: notification prefs, DM privacy, theme, password, delete account.
- Q&A extras: Peer Mentor/Admin verification badge (FR-117), attachments, similar-question panel, AI summary with label and report, editable AI tags; held state S-23 visible only to the author.
- Groups and sessions S-27 to S-34: public/private (FR-116), goals with AI-extracted tasks that need accept, Jitsi via `@jitsi/react-sdk`, audio-only and chat-only modes, past start rejected.
- Mentorship S-35 to S-39: verified mentors only, duplicate pending blocked, 72-h expiry countdown, availability grid, rating after completion.
- Messages and notifications S-40, S-41: Socket.IO, sent/read, presence, reconnect + resend, messages ≤ 2,000 chars, withdrawn placeholder; bell badge.
- Reputation S-42 (thresholds from the API), Report/Block/Appeal S-43.
- Admin S-44 to S-48: moderation queue with keyboard A/R/D, removal needs a reason, cannot suspend self or the last admin, audit log filters.

<!-- split: docs/plan/10-quality-release.md -->
## 10. MVP quality and release (PQ)

**PQ.1** Playwright live run of the backend plan's smoke flow (register → log in → log out; admin creates course → student joins; ask, answer, comment, vote, accept; upload, retry, preview, download; semantic search and keyword fallback), on mobile and desktop.
**PQ.2** axe on every page in e2e; keyboard-only pass of each flow; NVDA + Firefox spot check of login, ask, thread, upload; results in `docs/quality/a11y.md` (WCAG 2.1 AA target).
**PQ.3** Lighthouse mobile on Home, Thread, Search: Performance ≥ 85, Accessibility ≥ 95; first-load JS ≤ 200 KB gzip per route where possible; lazy-load the Markdown preview and media preview. Results in `docs/quality/performance.md`.
**PQ.4** Every MVP route at 360, 768, 1440: no horizontal scroll at 360.
**PQ.5** No auth data in JS storage; sanitised Markdown; CSP and headers; external links `noopener`; file checks client-side (backend checks again); no secrets in the client bundle (`NEXT_PUBLIC_` review).
**PQ.6** `docs/quality/trace.md`: MVP FR id → screen → component/test. Gaps listed.
**PQ.7** Human-approved production deploy: Vercel (frontend) with `BACKEND_ORIGIN` pointing at Render; backend `trustedOrigins` includes the production URL; smoke test; tag `v0.1.0-mvp`; evidence (screenshots, CI links, test counts, Lighthouse, a11y) in `docs/evidence/`. Real results only. No user testing is run or claimed.

<!-- split: docs/plan/11-git.md -->
## 11. Git workflow

- Branch per task: `feat/p7-3-thread`, `chore/…`, `fix/…`. Conventional commits.
- Claude Code commits on the task branch; the user pushes and merges after review (the backend repo requires approval even for commits; the frontend allows local commits so work is not lost).
- PR into `main` with CI green and screenshots at 360 and 1440. Hassan reviews CONTRACT.md changes; Muneeb reviews UI.
- Commits and pushes use only the repo owner's name and email; no Claude co-author trailers or "Generated with Claude" lines (also set by `"includeCoAuthoredBy": false` in `.claude/settings.json`).
- Never commit `.env*` (except `.env.example`), build output, or `CLAUDE.local.md`.
