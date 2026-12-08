# CONTEXT (read first every session)
Updated: 2026-12-08 after P0

## Status
Phase: P1 · Next task: P1.1 · Blocked: none

## Stack (versions recorded in DECISIONS.md)
Next.js App Router · TS strict · Tailwind v3 (tokens.css vars) · TanStack Query · RHF + Zod · Radix primitives · socket.io-client · @jitsi/react-sdk · MSW (mocks) · Vitest + Testing Library · Playwright + axe · pnpm

## Where things are
app/(public) app/(workspace) app/(admin) · components/ui (primitives) · components/layout (shells) · features/<area>/ (screens, hooks, api) · lib/api (client, types, socket) · mocks/ (MSW) · docs/plan (phase files) · docs/design (screens, spec, tokens) · docs/specs (SRS.md, SDS.md: reference copies) · docs/api/CONTRACT.md

## Run
pnpm dev · pnpm typecheck · pnpm lint · pnpm test · pnpm e2e · NEXT_PUBLIC_API_MOCK=1 uses MSW

## Built so far
Docs and context system only (P0). No app code yet.

## Open questions (details in DECISIONS.md)
Q-1 auth token storage · Q-2 API base URL and CORS · Q-3 contract owner
