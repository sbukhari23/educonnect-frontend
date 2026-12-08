# EduConnect frontend: rules for Claude Code

Next.js (App Router) + TypeScript (strict) + Tailwind v3 web client for EduConnect, a course-based peer-learning platform. The backend is a separate Express API (Hassan). This repo is frontend only.

## Session start (do this, in order, then stop reading)
1. `CONTEXT.md` (whole file, short).
2. `docs/TRACKER.md`: find the first `[~]` task, else the first `[ ]` task. Note the plan file it cites.
3. That ONE plan file in `docs/plan/`. Read only the section for the task (use grep or line ranges).
4. For a screen task: `grep "S-xx" docs/design/SCREENS.md` and the matching `docs/design/UI_Specification.md` section, then view the screen PNG(s) in `docs/design/screens/`.
5. Behaviour unclear: `grep -n "FR-0xx" docs/specs/SRS.md` (or SDS.md for design/data), then read only those lines. Never load a whole spec.
6. `docs/DECISIONS.md` only if the task touches an open question (`Q-`) or an earlier decision (grep first).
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
