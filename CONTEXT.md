# CONTEXT (read first every session)

Updated: 2026-12-16

## Status

Phase: P9 (all MVP screens built on mocks) · Wire-up to the backend still to do: P5.2, P6.3, P7.4, P8.5, P8.6 (need the backend running; resources and search need Hassan's routes, Q-9) · P1.8 Vercel is a human step
Git: PRs #1 and #2 merged; later branches unpushed (last: feat/ui3-shadcn-font). Testing against the real backend happens on Hassan's machine; this machine uses mocks.
Backend: synced at 7888189 (2026-12-16): auth, communities, Q&A, search, resources built. Auth unchanged since the review, so BACKEND_SYNC_REPORT.md blockers are open. Clone: D:/FYP/educonnect-backend (read-only).

## Stack

Next.js App Router · React · TS strict · Tailwind v3 (tokens.css) · Better Auth client · TanStack Query · RHF + Zod 4 · Radix primitives · MSW · Vitest + Testing Library · Playwright + axe · pnpm · Node 22

## Architecture in one line

Browser → same-origin /api/* (Next rewrite) → Express /api/v1/* and Better Auth /api/v1/auth/* (cookie session). MSW replaces the backend when NEXT_PUBLIC_API_MOCK=1.

## Where things are

app/(public) app/(workspace) app/(admin) · components/ui · components/layout · features/<area>/ · lib/api · lib/auth · lib/features.ts · lib/limits.ts · mocks/ · docs/plan · docs/design · docs/specs · docs/api/CONTRACT.md

## Run

pnpm dev · pnpm typecheck · pnpm lint · pnpm test · pnpm e2e (mocks) · pnpm e2e:live (local backend) · BACKEND_ORIGIN in .env.local

## Built so far

P1 scaffold and tooling; P2 UI kit (components/ui, lib/cn.ts, gallery at /dev/components); P3 shells, guards (proxy.ts, lib/auth/session.ts), app states ; P4 data layer: lib/api (client, schemas, keys, upload), features/{communities,qa}/api.ts, mocks/ (MSW 3, built routes only) (merged); P5.1 public screens (features/auth, features/legal); P6 communities, home and admin courses; P7 Q&A (list, ask, thread); P8 resources (library, upload, detail) and search. Branches P5.1 to P8.4 are stacked and unpushed (last: feat/p8-4-search); docs/api/CONTRACT.md; lib/limits.ts, lib/api types and error codes. Mock sign-in on /login when NEXT_PUBLIC_API_MOCK=1.

## UI feedback round (2026-12-16), one phase at a time

1. [x] Resources synced to backend · 2. [x] My courses page with All/Active/Archived filter, back buttons · 3. [x] shadcn/ui styling + Google Sans (components.json; future shadcn adds go to components/shadcn) · 4. [x] Posts: Question/Answer labels, indented comments, three-dot menu (features/qa/components/PostActions), links open in new tab (GFM autolinks) · 5. [x] Rich text editor (components/ui/MarkdownEditor, Tiptap; value stays Markdown, adapted in lib/editor-markdown.ts; comments stay a plain box). All five done; next: test checklist for Hassan's device

## Open conflicts / questions (details in DECISIONS.md)

C-4, C-6, C-8, C-9 · Q-2, Q-3, Q-7, Q-8

Navigation: /my-courses (All/Active/Archived); components/ui/BackLink (also rendered by Breadcrumbs); lib/history.ts. Run e2e with E2E_PORT=3199 while a dev server holds 3000.
