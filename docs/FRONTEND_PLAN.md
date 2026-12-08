# EduConnect Frontend: Build Plan for Claude Code

Repo: https://github.com/sbukhari23/educonnect-frontend (empty at plan time)
Team: Syed Muneeb Ur Rehman Bukhari (frontend), Hassan Shahid (backend, separate Express repo)
Source of truth for behaviour: SRS v1.0 and SDS v1.0 (Markdown reference copies in `docs/specs/`; the Word files are the official versions). Source of truth for looks: Figma Product file `lPovce8G2CjXawkPX7pVic` and the PNG exports.

## How to use this file

1. Put this file in the repo at `docs/FRONTEND_PLAN.md` and commit it (see Phase 0).
2. Open Claude Code in the repo and paste:

   > Read `docs/FRONTEND_PLAN.md` sections 0 and 1 only, then execute Phase 0 exactly. Stop after P0.9 and report.

3. Every later session starts with only:

   > Start session.

   The session protocol in `CLAUDE.md` does the rest.

After Phase 0, Claude Code never reads this whole file again. It reads the split files in `docs/plan/`.

<!-- split: docs/plan/00-bootstrap.md -->
## 0. Phase 0: Bootstrap docs and context system

Goal: create the files that give every future session fast, cheap context. Do these steps in order.

**P0.1 Design inputs (done).** These are already in the repo, copied from the team's Figma handoff. Everyone works from these repo copies, never from a personal folder:

| File | Contents |
| --- | --- |
| `docs/design/tokens.css` | Design tokens (CSS variables, light and dark) |
| `docs/design/tailwind.config.ts` | Tailwind v3 theme built on the tokens |
| `docs/design/UI_Specification.md` | Per-screen objects, actions, responses, FR ids |
| `docs/design/screens/` | 96 PNGs: `S-xx_Name_Mobile|Desktop_State.png` |
| `docs/design/SCREENS.md` | Screen inventory S-01 to S-48 with FR traces |
| `docs/design/FLOWS.md` | User flows F1 to F10 |
| `docs/design/A11Y_CONTENT.md` | Accessibility and copy rules |

If a design file changes in Figma, re-export it into `docs/design/` in a PR and log it in DECISIONS.md.

**P0.2 Split this plan.** Run once from the repo root:

```bash
node -e "const fs=require('fs');const t=fs.readFileSync('docs/FRONTEND_PLAN.md','utf8');const parts=t.split(/<!-- split: (.+?) -->\n/);for(let i=1;i<parts.length;i+=2){fs.mkdirSync(require('path').dirname(parts[i]),{recursive:true});fs.writeFileSync(parts[i],parts[i+1].trim()+'\n');}console.log((parts.length-1)/2,'files');"
```

Expect 12 files in `docs/plan/`.

**P0.3 Create `CLAUDE.md`** at the repo root with exactly the template in section 1.1. Keep it under 100 lines, because Claude Code loads it in every session.

**P0.4 Create `CONTEXT.md`** at the repo root from template 1.2.

**P0.5 Create `docs/TRACKER.md`** from template 1.3 (the full task list).

**P0.6 Create `docs/DECISIONS.md`, `docs/LOG.md`, `docs/ISSUES.md`** from templates 1.4, 1.5 and 1.6. Seed DECISIONS.md with the rows in 1.4.

**P0.7 Create `.claude/settings.json`** from template 1.7 (blocks reads of build output and lockfiles).

**P0.8 Create `.gitignore`** with: `node_modules/ .next/ out/ coverage/ playwright-report/ test-results/ .env*.local .env CLAUDE.local.md .claude/settings.local.json *.tsbuildinfo .vercel`

**P0.9 Commit** on a branch `chore/bootstrap`: "docs: add plan, context and tracking files". Mark P0.x `[x]`, add a LOG line, stop.

<!-- split: docs/plan/01-templates.md -->
## 1. File templates

### 1.1 `CLAUDE.md`

```markdown
# EduConnect frontend: rules for Claude Code

Next.js (App Router) + TypeScript (strict) + Tailwind v3 web client for EduConnect, a course-based peer-learning platform. The backend is a separate Express API (Hassan). This repo is frontend only.

## Session start (do this, in order, then stop reading)
1. `CONTEXT.md` (whole file, short).
2. `docs/TRACKER.md`: find the first `[~]` task, else the first `[ ]` task. Note the plan file it cites.
3. That ONE plan file in `docs/plan/`. Read only the section for the task (use grep or line ranges).
4. For a screen task: `grep "S-xx" docs/design/SCREENS.md` and the matching `docs/design/UI_Specification.md` section, then view the screen PNG(s) in `docs/design/screens/`.
5. `docs/DECISIONS.md` only if the task touches an open question (`Q-`) or an earlier decision (grep first).
Then say in one line which task you are starting, and start.

## Token rules
- Never read whole folders "for context". Never re-read a file you read this session. Never print file contents back in chat.
- Use `grep -n`/`rg` and line ranges. Never open node_modules, .next, lockfiles or coverage output.
- Run only the tests for the files you changed (`pnpm vitest run <path>`); run the full suite at phase ends.
- Chat replies: what changed, what's next, what needs a human. No recaps, no restating the plan.

## Code rules
- Design tokens only: Tailwind theme classes from `tailwind.config.ts`. No raw hex, no arbitrary values (`p-[13px]`), spacing on the 4-px scale.
- Use components from `components/ui` before writing new markup; add new primitives there, not inside features.
- Server state via TanStack Query hooks in `features/<name>/api.ts`; never call fetch from components.
- All API calls through `lib/api/client.ts`; types in `lib/api/types.ts`; never invent an endpoint. If one is missing, add it to `docs/api/CONTRACT.md` marked DRAFT and log Q- in DECISIONS.md.
- Forms: React Hook Form + Zod; limits come from `lib/limits.ts`.
- Every screen ships 5 states: default, loading (skeleton), empty, error, success, plus any extra states listed for it (held, locked, disabled, expired…).
- Accessibility: semantic HTML, labels on every input, focus visible, targets >= 44 px, contrast from tokens, status never by colour alone, dialogs trap focus and close on Esc.
- Copy: never name a specific university in UI text; label all AI output as AI-generated; plain language.
- If a screen image and the SRS disagree, follow the SRS and log it in DECISIONS.md.

## Never
Commit secrets or `.env*`; push to `main` directly; delete tests to make them pass; change the API contract without logging it; disable lint/type rules without a DECISIONS line.

## End of every task
1. Run typecheck, lint and the related tests. Fix failures.
2. `docs/TRACKER.md`: set the status (`[x]`, or `[!] reason`).
3. Update `CONTEXT.md` only if a fact in it changed.
4. Add one line to `docs/LOG.md`. Commit with a conventional message. Stop.
```

### 1.2 `CONTEXT.md` (max 60 lines; rewrite, don't append)

```markdown
# CONTEXT (read first every session)
Updated: <date> after <task id>

## Status
Phase: P0 · Next task: P1.1 · Blocked: none

## Stack (versions recorded in DECISIONS.md)
Next.js App Router · TS strict · Tailwind v3 (tokens.css vars) · TanStack Query · RHF + Zod · Radix primitives · socket.io-client · @jitsi/react-sdk · MSW (mocks) · Vitest + Testing Library · Playwright + axe · pnpm

## Where things are
app/(public) app/(workspace) app/(admin) · components/ui (primitives) · components/layout (shells) · features/<area>/ (screens, hooks, api) · lib/api (client, types, socket) · mocks/ (MSW) · docs/plan (phase files) · docs/design (screens, spec, tokens) · docs/api/CONTRACT.md

## Run
pnpm dev · pnpm typecheck · pnpm lint · pnpm test · pnpm e2e · NEXT_PUBLIC_API_MOCK=1 uses MSW

## Built so far
(one line per finished area, e.g. "UI kit: Button, Input, ... in /dev/components")

## Open questions (details in DECISIONS.md)
Q-1 auth token storage · Q-2 API base URL and CORS · Q-3 contract owner
```

### 1.3 `docs/TRACKER.md`

Status marks: `[ ]` todo, `[~]` in progress, `[x]` done, `[!]` blocked (+ reason). One line per task, form `- [ ] ID Title → plan file`. Copy the task list in section 2 exactly.

### 1.4 `docs/DECISIONS.md` (one line each: date · decision · why)

Seed with:

```markdown
# DECISIONS
- <date> · Tailwind v3, reusing docs/design/tailwind.config.ts and tokens.css as-is · handoff was built for v3; avoids re-mapping tokens
- <date> · Frontend develops against MSW mocks behind NEXT_PUBLIC_API_MOCK until the backend routes exist · backend is built in parallel
- <date> · SRS wins over screen images. Known mismatches: S-22 shows a downvote → build upvotes only (FR-029); S-25 → accept PDF, DOCX, PPTX, TXT, ZIP, JPG, PNG, MP4 up to 25 MB, topic and alt text optional unless an image (FR-043); S-37 → course OR topic (FR-070); S-02 → no university affiliation step (FR-004 deferred); S-42 → thresholds come from the API (FR-089) · SRS v1.0
- <date> · Yellow TBD notes in screen images are design notes, not UI · user decision
- <date> · Limits: title 5–200, body ≤ 20,000, message ≤ 2,000, bio ≤ 1,000 chars; 5 failed logins → 15-min lock; 30-min inactivity timeout; mentorship request expires after 72 h; 50 AI requests per user per day · SRS/SDS
- <date> · If the AI service is down: posts stay hidden (pending), search falls back to keyword with a banner (FR-040); a chat message is delivered, then withdrawn if flagged · SRS/SDS
## Open
- Q-1 · Where the auth token lives. Default until Hassan answers: access token in memory, refresh token in an httpOnly Secure SameSite=None cookie set by the API; 401 → one silent refresh → else log out
- Q-2 · API base URL per environment and CORS origins (Vercel preview + prod)
- Q-3 · Who owns docs/api/CONTRACT.md; default: frontend drafts, Hassan confirms each route group
```

### 1.5 `docs/LOG.md`

`date · task ids done · next · human needed` (one line per session). Keep the last 15 lines; fold older lines into one summary line at the top.

### 1.6 `docs/ISSUES.md`

Table: `id · screen/area · severity 0–4 · description · status (open/fixed)`. Close by marking `fixed`, never delete.

### 1.7 `.claude/settings.json`

```json
{
  "permissions": {
    "deny": [
      "Read(./node_modules/**)",
      "Read(./.next/**)",
      "Read(./coverage/**)",
      "Read(./playwright-report/**)",
      "Read(./pnpm-lock.yaml)",
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}
```

<!-- split: docs/plan/02-tasks.md -->
## 2. Task list (copy into docs/TRACKER.md)

```markdown
# TRACKER
## P0 Bootstrap → 00-bootstrap.md
- [ ] P0.1 Copy design inputs into docs/design
- [ ] P0.2 Split plan into docs/plan
- [ ] P0.3 CLAUDE.md
- [ ] P0.4 CONTEXT.md
- [ ] P0.5 TRACKER.md
- [ ] P0.6 DECISIONS, LOG, ISSUES
- [ ] P0.7 .claude/settings.json
- [ ] P0.8 .gitignore
- [ ] P0.9 Commit bootstrap
## P1 Scaffold and tooling → 03-scaffold.md
- [ ] P1.1 Create Next.js app (TS, App Router, ESLint, pnpm)
- [ ] P1.2 Tailwind v3 + tokens.css + fonts
- [ ] P1.3 Lint, format, strict TS, path aliases, scripts
- [ ] P1.4 Vitest + Testing Library
- [ ] P1.5 Playwright + axe
- [ ] P1.6 Env handling (lib/env.ts)
- [ ] P1.7 GitHub Actions CI
- [ ] P1.8 Vercel project + preview deploys
## P2 UI kit → 04-ui-kit.md
- [ ] P2.1 /dev/components gallery route (dev only)
- [ ] P2.2 Button, IconButton, Link
- [ ] P2.3 Text field, Password field, Textarea, Select, Checkbox, Radio, Switch, Field error
- [ ] P2.4 Inline alert, Toast, Banner, Badge, Status chip, AI label
- [ ] P2.5 Card, Avatar, Tag/Chip, Empty state, Skeleton, Spinner, Progress bar
- [ ] P2.6 Dialog, Confirm dialog, Sheet, Popover, Menu, Tabs, Breadcrumbs, Pagination
- [ ] P2.7 File dropzone, Vote control, Rich-text editor (minimal), Date/time input
- [ ] P2.8 Kit review: a11y + 360 px + dark mode
## P3 Shells and routing → 05-shells.md
- [ ] P3.1 Route map and folders
- [ ] P3.2 Public shell
- [ ] P3.3 Workspace shell (top bar, sidebar, bottom tabs, avatar menu)
- [ ] P3.4 Admin shell
- [ ] P3.5 Auth guard, role gate, session timeout
- [ ] P3.6 Global loading, error, not-found pages
## P4 Data layer → 06-data.md
- [ ] P4.1 docs/api/CONTRACT.md draft from SDS Table 5.5
- [ ] P4.2 lib/api client, errors, types
- [ ] P4.3 Auth session handling (per Q-1)
- [ ] P4.4 TanStack Query setup + query keys
- [ ] P4.5 MSW mocks + seed data
- [ ] P4.6 Socket.IO client + event types
## P5 Features → 07-features.md (each: build all states, tests, a11y check)
- [ ] P5.1 Auth: S-01 Landing, S-02 Register, S-03 Check email, S-04 Verified/expired
- [ ] P5.2 Auth: S-05 Log in, S-06 Forgot/reset, S-07 Suspended, S-08 Legal pages
- [ ] P5.3 Onboarding S-09 (3 steps)
- [ ] P5.4 Profile: S-10, S-11, S-12
- [ ] P5.5 Settings S-13
- [ ] P5.6 Home S-14
- [ ] P5.7 Search S-15, S-16
- [ ] P5.8 Communities S-17, S-18, S-19
- [ ] P5.9 Q&A list and ask: S-20, S-21
- [ ] P5.10 Thread S-22, held state S-23
- [ ] P5.11 Resources S-24, S-25, S-26
- [ ] P5.12 Groups S-27, S-28, S-29, S-31
- [ ] P5.13 Goals and tasks S-30
- [ ] P5.14 Sessions S-32, S-33 (Jitsi), S-34
- [ ] P5.15 Mentors S-35, S-36, S-37
- [ ] P5.16 Mentorships S-38, Mentor hub S-39
- [ ] P5.17 Messages S-40 (realtime)
- [ ] P5.18 Notifications S-41 + top-bar bell
- [ ] P5.19 Reputation S-42, Report/Block/Appeal S-43
- [ ] P5.20 Admin dashboard S-44
- [ ] P5.21 Moderation queue S-45 (keyboard A/R/D)
- [ ] P5.22 Mentor verification S-46
- [ ] P5.23 Users and communities S-47
- [ ] P5.24 Point rules + audit log S-48
## P6 Backend integration → 08-integration.md
- [ ] P6.1 Contract check with Hassan, route group by route group
- [ ] P6.2 Switch auth to real API
- [ ] P6.3 Switch each feature (mock flag per area)
- [ ] P6.4 Socket.IO against real server
- [ ] P6.5 Uploads against Supabase Storage flow
## P7 Quality → 09-quality.md
- [ ] P7.1 E2E: flows F1–F10
- [ ] P7.2 Accessibility audit (axe + keyboard + screen reader spot check)
- [ ] P7.3 Performance budgets (Lighthouse, bundle size)
- [ ] P7.4 Responsive sweep 360 / 768 / 1440
- [ ] P7.5 Security review (XSS, tokens, headers)
- [ ] P7.6 Requirement trace table
## P8 Release → 10-release.md
- [ ] P8.1 Production deploy
- [ ] P8.2 README + developer guide
- [ ] P8.3 Evidence pack for the FYP report
```

<!-- split: docs/plan/03-scaffold.md -->
## 3. Phase 1: Scaffold and tooling

**P1.1** `pnpm create next-app@latest .` with: TypeScript yes, ESLint yes, App Router yes, `src/` no, Turbopack default, import alias `@/*`, **Tailwind no** (added in P1.2 as v3). Record the Next.js, React and Node versions in DECISIONS.md. Add `"engines"` and `.nvmrc` with the Node LTS used.

**P1.2** `pnpm add -D tailwindcss@3 postcss autoprefixer`. Copy `docs/design/tailwind.config.ts` to the root and `docs/design/tokens.css` to `app/tokens.css`. Fix the `content` globs to include `features/**` and `app/**`. Import `tokens.css` first in `app/globals.css`, then the three `@tailwind` directives. Load Inter and JetBrains Mono with `next/font` and map them to `--font-sans` and `--font-mono`. Dark mode is the `.dark` class (toggle comes later in S-13).

**P1.3** ESLint: next + `@typescript-eslint/strict` + `jsx-a11y` + `import/order`; Prettier with `prettier-plugin-tailwindcss`. Add a lint rule or test that fails on arbitrary Tailwind values (`-\[`) in `app/`, `components/`, `features/`. `tsconfig`: `strict`, `noUncheckedIndexedAccess`. Scripts: `dev, build, start, typecheck, lint, format, test, e2e`.

**P1.4** Vitest + jsdom + `@testing-library/react` + `@testing-library/user-event` + `vitest-axe`. One smoke test.

**P1.5** Playwright (Chromium, Firefox, WebKit; projects for 360×800 mobile and 1440×900 desktop) + `@axe-core/playwright`. One smoke e2e that loads `/`.

**P1.6** `lib/env.ts` validates env with Zod: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SOCKET_URL`, `NEXT_PUBLIC_JITSI_DOMAIN`, `NEXT_PUBLIC_API_MOCK`. Add `.env.example` (committed) with dummy values.

**P1.7** `.github/workflows/ci.yml`: on PR and push to main → install (pnpm cache) → typecheck → lint → test → build. E2E runs on PRs to main only.

**P1.8** Human step: connect the repo to Vercel, set env vars per environment, protect `main` (PR + CI required). Claude Code writes the steps into `docs/DEPLOY.md` and marks P1.8 `[!] needs repo owner` until done.

Done when: `pnpm build` passes in CI and the Vercel preview shows the default page with Inter loaded and a token colour applied.

<!-- split: docs/plan/04-ui-kit.md -->
## 4. Phase 2: UI kit (design system in code)

Source: `docs/design/tokens.css`, `tailwind.config.ts`, and the components visible in the screen PNGs. If the Figma MCP server is connected, `get_design_context`/`get_screenshot` on the DS file `I7THiExtxZ5Jj0DUXdJEnF` may be used read-only for exact specs; never edit Figma.

Rules for every component:
- File `components/ui/<Name>.tsx`, a story-like demo block in `app/dev/components/page.tsx` (route returns `notFound()` in production), and `<Name>.test.tsx` covering render, keyboard use and `axe` with no violations.
- Build on Radix primitives where behaviour is complex (Dialog, Popover, DropdownMenu, Tabs, Switch, Checkbox, RadioGroup, Select, Toast). Style with tokens only.
- Variants with `class-variance-authority`; merge classes with `tailwind-merge`.
- Sizes: interactive targets ≥ 44 px. States: default, hover, focus-visible, active, disabled, loading where relevant, error where relevant.
- Light and dark both checked.

P2.2–P2.7 list the components. Names follow the Figma layer names (`Button/primary`, `Text field`, `Password field`, `Inline alert`, `File dropzone`, `Confirm dialog`, `Top bar`, `Bottom tab bar`, `Resource card`, `Progress bar`, `Breadcrumbs`). Notes:
- **AI label**: a small badge "AI-generated" plus a "Report" link slot; used by every AI output.
- **Status chip**: icon + text (never colour only) for pending, held, published, removed, expired, accepted, verified.
- **Vote control**: upvote only, shows count, disabled with a reason tooltip on own posts.
- **Rich-text editor**: minimal (bold, italic, code, list, link) using a light library (e.g. Tiptap starter kit); output sanitised Markdown or HTML (decide in DECISIONS).
- **File dropzone**: shows accepted types and 25 MB limit, keyboard operable, emits validated files.

**P2.8** review: open `/dev/components` at 360 px and 1440 px, light and dark; run axe; log failures in ISSUES.md and fix before `[x]`.

<!-- split: docs/plan/05-shells.md -->
## 5. Phase 3: App shells and routing

**P3.1 Route map** (URLs mirror the hierarchy; max depth 3; breadcrumbs from depth 2):

| Route group | Routes | Screens |
| --- | --- | --- |
| `(public)` | `/` `/register` `/register/check-email` `/verify/[token]` `/login` `/forgot-password` `/reset-password/[token]` `/suspended` `/legal/[terms|privacy|guidelines]` | S-01 to S-08 |
| `(workspace)` | `/onboarding/[step]` `/home` `/search` `/me` `/me/edit` `/u/[id]` `/settings` | S-09 to S-16 |
| | `/c` `/c/request` `/c/[code]` `/c/[code]/ask` `/c/[code]/q/[id]` `/c/[code]/resources` `/c/[code]/resources/upload` `/c/[code]/resources/[id]` | S-17 to S-26 |
| | `/groups` `/groups/new` `/groups/[id]` `/groups/[id]/goals` `/groups/[id]/members` `/groups/[id]/sessions/new` `/groups/[id]/sessions/[sid]` `/groups/[id]/sessions/[sid]/end` | S-27 to S-34 |
| | `/mentors` `/mentors/[id]` `/mentorships` `/mentor-hub` `/messages` `/messages/[cid]` `/notifications` `/reputation` | S-35 to S-42 |
| `(admin)` | `/admin` `/admin/moderation` `/admin/verification` `/admin/users` `/admin/communities` `/admin/rules` `/admin/audit` | S-44 to S-48 |

S-37 (request mentorship) and S-43 (report/block/appeal) are sheets/dialogs, not routes. Use parallel or intercepting routes only if needed; plain client-side dialogs are fine.

**P3.2 Public shell**: header (logo, Log in / Register), footer links (Terms, Privacy, Guidelines). No main navigation.

**P3.3 Workspace shell**: top bar (logo, global search, notification bell with unread count, avatar menu → Profile, Settings, Log out); desktop sidebar (Home, My Courses expandable, Study Groups, Mentors or Mentor hub by role, Messages, Notifications); mobile bottom tabs (Home, Courses, Groups, Mentors, Messages) with badges. Skip link to main content.

**P3.4 Admin shell**: visibly different header ("Administrator"), own navigation, link back to the workspace.

**P3.5 Guards**: middleware redirects unauthenticated users from `(workspace)` and `(admin)` to `/login?next=`. Role gate hides navigation and shows 403 for wrong roles, but the server still enforces access. Suspended → `/suspended`. Inactivity: warn at 28 min, log out at 30 min (NFR). Onboarding not finished → `/onboarding/1`.

**P3.6** `loading.tsx` skeletons per shell, `error.tsx` with retry, `not-found.tsx`.

Done when: every route in the table renders a placeholder with the right shell, title and breadcrumbs, and e2e checks redirect rules.

<!-- split: docs/plan/06-data.md -->
## 6. Phase 4: Data layer

**P4.1 `docs/api/CONTRACT.md`**: one section per SDS route group (Authentication, User Profiles, Communities and Q&A, Resources, Study Groups and Sessions, Mentorship, Search and AI, Messaging and Notifications, Reputation, Moderation and Administration). For each endpoint: method, path, auth, request, response, errors. Mark every endpoint `DRAFT` until Hassan confirms; then `CONFIRMED <date>`. Socket events listed separately (message new/withdrawn, notification new, presence, session state). Do not guess field names silently: follow the SDS data dictionary (Table 5.3) names, camel-cased.

**P4.2 `lib/api/client.ts`**: fetch wrapper with base URL from env, JSON, bearer token, 30 s timeout, typed `ApiError { status, code, message, fieldErrors? }`, one retry for idempotent GETs on network errors. `lib/api/types.ts` holds DTO types; Zod schemas parse responses in development.

**P4.3 Auth session** per Q-1 default: `AuthProvider` keeps the access token in memory; on 401 call refresh once, then retry; on failure clear the session and go to `/login`. Log out calls the API and clears query cache.

**P4.4** `QueryClientProvider` with sensible `staleTime`; query keys in `lib/api/keys.ts`; optimistic updates only for votes, task ticks, mark-read.

**P4.5 MSW**: handlers in `mocks/handlers/<group>.ts` matching CONTRACT.md exactly; seed data in `mocks/data/` (generic names and course codes, no real university). Enable in browser and in Vitest when `NEXT_PUBLIC_API_MOCK=1`. Include error, empty and slow variants switchable by query string (`?mock=empty|error|slow`) so every state can be shown.

**P4.6 Socket**: `lib/realtime/socket.ts` single connection after login, typed events, reconnect with backoff, exposes connection status for the "disconnected" banner; feeds Query cache updates.

<!-- split: docs/plan/07-features.md -->
## 7. Phase 5: Features

### 7.1 Recipe for every feature task (follow exactly)
1. `grep` the screen rows in `docs/design/SCREENS.md` and the matching `UI_Specification.md` section; view the Mobile and Desktop PNGs; grep the cited FR ids in `docs/specs/SRS.md` only if behaviour is unclear, and read only the matching lines.
2. List the states to build (5 standard + extras) at the top of the PR description.
3. Add or confirm endpoints in CONTRACT.md and MSW handlers.
4. Build in `features/<area>/`: `components/`, `hooks/`, `api.ts`, `schemas.ts`; route file in `app/` stays thin.
5. Tests: unit for schemas and hooks; component test per state with axe; one Playwright path for the main action.
6. Check at 360 px and 1440 px; keyboard only; dark mode.
7. Self-review checklist (below). Failures → ISSUES.md, fix, then `[x]`.

**Self-review checklist:** FR ids covered · all states · tokens only, no arbitrary values · labels, focus, 44 px targets, Esc closes dialogs · no overflow at 360 · copy plain, no university name, AI labelled · errors say what happened and what to do · no console errors.

### 7.2 Feature notes (only what the screens and spec don't already say)

| Task | Notes |
| --- | --- |
| P5.1 | Register: name, email, password + strength meter, role Student / Peer Mentor, Terms checkbox (records version). No affiliation step. Check-email: resend with cooldown. Verify: success → login; expired → resend. |
| P5.2 | Login: one generic error, focus moves to it; after 5 failures show 15-min lockout timer. Suspended page shows reason. Legal pages: long-form readable layout. |
| P5.3 | 3-step stepper with Skip: courses (search by code), profile basics, suggestions (communities, mentors). |
| P5.4 | Per-field visibility toggles; avatar JPG/PNG with crop; public profile shows only visible fields + Message, Block, Report. |
| P5.5 | Notification prefs by type, DM privacy, presence, theme, password, delete account (confirm dialog). |
| P5.6–5.7 | Search ranks by meaning; "Summarise results" → AI label + source links; keyword-fallback banner when AI is down; daily AI limit message; no-results suggestions. |
| P5.8 | Join/leave with confirm; only members post; request community form. |
| P5.9 | Ask: guidelines modal first time; similar threads panel while typing (debounced); AI tags editable; draft autosave (localStorage); limits from `lib/limits.ts`. |
| P5.10 | Upvote only; accept (author); verify (Peer Mentor/Admin, FR-117); comments; AI thread summary with Report; held state visible only to author with Edit/Delete. |
| P5.11 | Two-step upload (request URL → upload to storage → confirm); progress; retry keeps metadata; similar-file dialog; inline preview for PDF/images. |
| P5.12–5.13 | Unique name check; join type open/approval; public/private (FR-116); goals with progress; AI-extracted tasks need accept. |
| P5.14 | Reject past start; Jitsi room from backend room link via `@jitsi/react-sdk`; audio-only / chat-only switches; permission-denied state; end page: optional check-in, AI summary labelled. |
| P5.15–5.16 | Only verified mentors listed; request disabled without free slot; duplicate pending blocked; 72-h expiry countdown; rate after completion; mentor hub availability grid with slot validation; unverified mentor → verification CTA. |
| P5.17 | Real-time: sent/read marks, presence, unread counts, disconnected banner + resend; message ≤ 2,000 chars; withdrawn message placeholder. |
| P5.18 | Grouped by day, filter by type, mark read, deep links; bell badge live via socket. |
| P5.19 | Privileges locked/unlocked with requirement text (thresholds from API); report reasons; one report per item; block confirm; appeal form on removed content. |
| P5.20–5.24 | Admin only. Queue with AI reason; Remove needs a reason; keyboard A/R/D, Esc; cannot suspend self or last admin; audit log filters by date, user, action. |

<!-- split: docs/plan/08-integration.md -->
## 8. Phase 6: Backend integration

1. With Hassan, walk CONTRACT.md one route group at a time; mark CONFIRMED or change it (log each change in DECISIONS.md).
2. Resolve Q-1 (token storage) and Q-2 (URLs, CORS) before P6.2. Cross-site cookies need `SameSite=None; Secure` and `credentials: 'include'`.
3. Replace the global mock flag with per-area flags (`NEXT_PUBLIC_MOCK_AREAS=qa,resources`) so areas switch one by one.
4. For each area: run its e2e against the real API on a preview deployment; fix mismatches in the client, not by loosening types.
5. Free-tier hosting sleeps after idle minutes: show a "waking the server" message if the first request takes > 5 s.

<!-- split: docs/plan/09-quality.md -->
## 9. Phase 7: Quality

**P7.1 E2E** for flows F1–F10 (`docs/design/FLOWS.md`), happy path plus the listed branches, on mobile and desktop projects, against mocks in CI and against the backend before release.

**P7.2 Accessibility**: axe in every e2e page; keyboard-only pass of each flow; screen reader spot check (NVDA + Firefox) of login, ask question, thread, moderation queue; record results in `docs/quality/a11y.md`. Target WCAG 2.1 AA.

**P7.3 Performance**: Lighthouse (mobile) on Home, Thread, Search: Performance ≥ 85, Accessibility ≥ 95. First-load JS per route under 200 KB gzip where possible; lazy-load Jitsi, the editor and PDF preview. Record in `docs/quality/performance.md`, matched to the SRS performance NFRs.

**P7.4 Responsive**: every route at 360, 768, 1440; no horizontal scroll at 360.

**P7.5 Security**: no `dangerouslySetInnerHTML` except sanitised (DOMPurify) rich text; CSP and security headers in `next.config`; tokens never in localStorage; external links `rel="noopener"`; file type checks client and server side.

**P7.6 Trace**: `docs/quality/trace.md`: FR id → screen → component/test file. Any FR without a test is listed as a gap.

Do not run or claim user testing; NFR-23 stays a future target.

<!-- split: docs/plan/10-release.md -->
## 10. Phase 8: Release

**P8.1** Merge to `main`, production deploy on Vercel, smoke e2e against production, tag `v1.0.0`.
**P8.2** README: what it is, stack, setup, env vars, scripts, mock mode, folder map, contribution rules; `docs/DEPLOY.md` final.
**P8.3** Evidence for the FYP report in `docs/evidence/`: screenshots per screen from the built app, CI run links, test counts, Lighthouse reports, a11y results, trace table. Only real results; no invented numbers.

<!-- split: docs/plan/11-git.md -->
## 11. Git workflow

- Branch per task group: `feat/p5-9-ask-question`, `chore/…`, `fix/…`. Conventional commits.
- PR into `main` with CI green; the backend developer reviews contract changes, the frontend developer reviews UI.
- Small PRs (one tracker task or a few related ones). Screenshots at 360 and 1440 in the PR description.
- Never commit `.env*` (except `.env.example`), build output, or `CLAUDE.local.md`.
