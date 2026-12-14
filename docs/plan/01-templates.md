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
