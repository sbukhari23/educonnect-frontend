# CONTEXT (read first every session)

Updated: 2026-12-14 session handoff

## Status

Phase: P5 · Next task: P5.2 (P1.8 Vercel is a human step, does not block) · Blocked: P4.5 partly (Q-9)
Git: PRs #1 and #2 merged into main. Backend review report sent to Hassan; awaiting fixes (2 blockers) and answers. After a new backend push: pull the clone and re-check.
Backend: synced at commit d80a7db (2026-12-14): P1 foundation, P2 auth, P3 communities, P4 Q&A done · P5 search, P6 resources not built. Clone: D:/FYP/educonnect-backend (read-only). Review: docs/BACKEND_SYNC_REPORT.md · summaries: docs/backend/.

## Stack

Next.js App Router · React · TS strict · Tailwind v3 (tokens.css) · Better Auth client · TanStack Query · RHF + Zod 4 · Radix primitives · MSW · Vitest + Testing Library · Playwright + axe · pnpm · Node 22

## Architecture in one line

Browser → same-origin /api/* (Next rewrite) → Express /api/v1/* and Better Auth /api/v1/auth/* (cookie session). MSW replaces the backend when NEXT_PUBLIC_API_MOCK=1.

## Where things are

app/(public) app/(workspace) app/(admin) · components/ui · components/layout · features/<area>/ · lib/api · lib/auth · lib/features.ts · lib/limits.ts · mocks/ · docs/plan · docs/design · docs/specs · docs/api/CONTRACT.md

## Run

pnpm dev · pnpm typecheck · pnpm lint · pnpm test · pnpm e2e (mocks) · pnpm e2e:live (local backend) · BACKEND_ORIGIN in .env.local

## Built so far

P1 scaffold and tooling; P2 UI kit (components/ui, lib/cn.ts, gallery at /dev/components); P3 shells, guards (proxy.ts, lib/auth/session.ts), app states ; P4 data layer: lib/api (client, schemas, keys, upload), features/{communities,qa}/api.ts, mocks/ (MSW 3, built routes only) (merged); P5.1 public screens (features/auth, features/legal); docs/api/CONTRACT.md; lib/limits.ts, lib/api types and error codes. Workspace and admin screens are still placeholders; mock sign-in on /login when NEXT_PUBLIC_API_MOCK=1.

## Open conflicts / questions (details in DECISIONS.md)

C-4, C-6, C-8, C-9 · Q-2, Q-3, Q-7, Q-8, Q-9
