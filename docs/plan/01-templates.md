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
