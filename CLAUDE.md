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
- While working, run only the tests for files you changed; run the full regression before calling a major change done (see below).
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

## Regression testing (after every major change)

A major change is a feature, a bug fix in app code, a shared component or `lib/` change, a dependency change or a backend sync. Docs-only edits are not.

1. Run `pnpm check` (typecheck, lint, format, unit tests) and `E2E_PORT=3199 pnpm e2e` (all browser tests; the port avoids a running dev server).
2. Do both before committing, and stop on a failure. Piping output can hide the exit code: use `set -o pipefail`.
3. New behaviour and every fixed bug get a test, so the next regression run covers it.
4. A test that fails at random is still a failure: find the cause or report it. Never skip or delete it.
5. Say in the reply what ran and the counts. Anything not run (such as the real backend) is named as not run.

## Git identity

Commits and pushes carry only the repo owner's git identity (the existing `git config user.name`/`user.email`; never change it or pass `--author`). No Claude attribution anywhere: no `Co-Authored-By` trailers, no "Generated with Claude" lines, in commits, PR descriptions or code comments.

## Never

Edit the backend repo; commit secrets or `.env*` (except `.env.example`); push, merge or force-push without the user's approval; delete or skip tests to pass; disable lint/type rules without a DECISIONS line; build post-MVP features before P9 unless the user asks.

## End of every task

1. typecheck + lint + related tests pass; full regression for a major change.
2. TRACKER status (`[x]`, or `[!] reason`); CONTEXT.md only if a fact changed; one LOG line.
3. Commit on the task branch with a conventional message. Do not push; tell the user it is ready. Stop.

## At every milestone (phase finished, or end of a session)

Update every relevant md file so the next session starts cold without losing anything: TRACKER (statuses, blockers with reasons), CONTEXT.md (current state, new ids/paths/commands, open questions), DECISIONS (new decisions, answered Q-ids), LOG (one line: done, next task, human needed), and any docs/plan file whose content changed. Remove stale facts instead of appending. Commit the md updates with the work.
