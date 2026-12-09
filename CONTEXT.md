# CONTEXT (read first every session)

Updated: 2026-12-09 after P0.10 (plan revision 2)

## Status

Phase: P1 · Next task: P1.8 (Vercel, human step) then P2.1 · Blocked: none
Backend MVP progress (from Hassan's docs/progress.md at backend commit a7a0477, checked 2026-12-09): P1 foundation done · P2 auth todo · P3 communities todo · P4 Q&A todo · P5 search todo · P6 resources todo. Clone: D:/FYP/educonnect-backend (read-only).

## Stack

Next.js App Router · React · TS strict · Tailwind v3 (tokens.css) · Better Auth client · TanStack Query · RHF + Zod 4 · Radix primitives · MSW · Vitest + Testing Library · Playwright + axe · pnpm · Node 22

## Architecture in one line

Browser → same-origin /api/* (Next rewrite) → Express /api/v1/* and Better Auth /api/auth/* (cookie session). MSW replaces the backend when NEXT_PUBLIC_API_MOCK=1.

## Where things are

app/(public) app/(workspace) app/(admin) · components/ui · components/layout · features/<area>/ · lib/api · lib/auth · lib/features.ts · lib/limits.ts · mocks/ · docs/plan · docs/design · docs/specs · docs/api/CONTRACT.md

## Run

pnpm dev · pnpm typecheck · pnpm lint · pnpm test · pnpm e2e (mocks) · pnpm e2e:live (local backend) · BACKEND_ORIGIN in .env.local

## Built so far

Docs, plan, design inputs and spec copies only. No app code yet.

## Open conflicts / questions (details in DECISIONS.md)

C-4 to C-6, C-7 · Q-2 to Q-7
