# TRACKER
## P0 Bootstrap → 00-bootstrap.md
- [x] P0.1–P0.9 Docs, context system, design inputs, specs
- [x] P0.10 Plan revision 2 (backend MVP alignment)
- [x] P0.11 Replace .claude/settings.json with the version in docs/plan/01-templates.md section 1.4; delete the 8 old plan files listed in docs/LOG.md
## P1 Scaffold and tooling → 04-scaffold.md
- [x] P1.1 Next.js app (TS, App Router, ESLint, pnpm, Node 22)
- [x] P1.2 Tailwind v3 + tokens.css + fonts
- [x] P1.3 Lint, format, strict TS, aliases, scripts, no-arbitrary-values check
- [x] P1.4 Vitest + Testing Library + vitest-axe
- [x] P1.5 Playwright + axe (mock and live projects)
- [x] P1.6 Env validation + /api rewrite to BACKEND_ORIGIN + security headers
- [x] P1.7 GitHub Actions CI
- [ ] P1.8 Vercel project (human step) → docs/DEPLOY.md
## P2 UI kit → 05-ui-kit.md
- [x] P2.1 /dev/components gallery (dev only)
- [x] P2.2 Button, IconButton, Link
- [x] P2.3 Form fields: Text, Password, Textarea (with counter), Select, Checkbox, Radio, Switch, Field error
- [x] P2.4 Feedback: Inline alert, Toast, Banner, Badge, Status chip, AI label
- [x] P2.5 Display: Card, Avatar, Tag, Empty state, Skeleton, Spinner, Progress bar
- [x] P2.6 Overlays and navigation: Dialog, Confirm dialog, Sheet, Popover, Menu, Tabs, Breadcrumbs, Pagination/Load more
- [x] P2.7 Domain: File dropzone, Vote control, Markdown editor + safe renderer
- [x] P2.8 Kit review (a11y, 360 px, dark)
## P3 Shells and routing → 06-shells.md
- [x] P3.1 Route map, feature flags (lib/features.ts)
- [x] P3.2 Public shell
- [x] P3.3 Workspace shell (MVP navigation)
- [x] P3.4 Admin shell
- [x] P3.5 Route guards (middleware cookie check + server session check), role gate
- [x] P3.6 Loading, error, not-found, offline and "server waking" states
## P4 Data layer → 07-data.md
- [x] P4.1 docs/api/CONTRACT.md: conventions + all MVP route groups (synced from backend where built, DRAFT otherwise)
- [x] P4.2 lib/api client, ApiError, error-codes, limits
- [x] P4.3 Better Auth client + session hooks
- [x] P4.4 TanStack Query setup, keys, invalidation map
- [x] P4.5 MSW handlers + seed data for all MVP groups, state switches: confirmed groups done; resources and search wait on Q-9
- [x] P4.6 Upload helper with progress, cancel and retry
## P5 MVP Auth → 08-mvp-features.md (needs B-P2 to wire)
- [x] P5.1 Build S-01 Landing, S-02 Register, S-05 Log in, S-07 Suspended, S-08 Legal (mocks)
- [ ] P5.2 Wire auth to backend; e2e live: register → log in → log out; lockout; 401/403 handling
## P6 MVP Communities → 08-mvp-features.md (needs B-P3 to wire)
- [x] P6.1 Build S-17 Browse, S-18 Community home (Q&A and Resources tabs), My Courses in nav, S-14 Home (MVP)
- [x] P6.2 Build admin communities: create, edit, archive (S-47 communities tab)
- [ ] P6.3 Wire communities + admin; e2e live
## P7 MVP Q&A → 08-mvp-features.md (needs B-P4 to wire)
- [x] P7.1 Build S-20 Question list (sort, unanswered filter)
- [x] P7.2 Build S-21 Ask question (draft autosave, limits)
- [x] P7.3 Build S-22 Thread: answers, comments, votes, accept, edit/delete, closed/locked state
- [ ] P7.4 Wire Q&A; e2e live
## P8 MVP Resources and Search → 08-mvp-features.md (needs B-P6, B-P5 to wire)
- [x] P8.1 Build S-24 Resource library (type filter)
- [x] P8.2 Build S-25 Upload (two-step, progress, retry keeps metadata)
- [x] P8.3 Build S-26 Resource detail (preview, download, edit/delete own)
- [x] P8.4 Build S-15 Search + S-16 No results (semantic/keyword mode banner, quota message, filters)
- [ ] P8.5 Wire resources; e2e live
- [ ] P8.6 Wire search (contract synced and mocked to real shape, 9d9127a; live e2e needs backend running)
## PQ MVP quality and release → 10-quality-release.md
- [ ] PQ.1 E2E smoke flow (backend plan section 5) against local backend
- [ ] PQ.2 Accessibility audit (axe + keyboard + screen reader spot check)
- [ ] PQ.3 Performance (Lighthouse, bundle budgets)
- [ ] PQ.4 Responsive sweep 360 / 768 / 1440
- [ ] PQ.5 Security review
- [ ] PQ.6 Requirement trace (MVP FRs)
- [ ] PQ.7 Production deploy (Vercel + Render + Supabase), smoke test, tag v0.1.0-mvp
## P9 Post-MVP (only after PQ.7, one area at a time, each needs its backend phase) → 09-post-mvp.md
- [!] P9.1 Email verification S-03, S-04, password reset S-06 + affiliation (when backend adds them) · blocked: backend 9d9127a has requireEmailVerification false and no password reset (DEC-04); also gated on PQ.7
- [ ] P9.2 Profiles, onboarding, settings S-09 to S-13
- [ ] P9.3 Community requests S-19; Q&A extras: verification badge, attachments, similar questions, AI summary, auto-tags
- [ ] P9.4 Moderation for authors S-23, report/block/appeal S-43
- [ ] P9.5 Study groups and sessions S-27 to S-34
- [ ] P9.6 Mentorship S-35 to S-39
- [ ] P9.7 Messages and notifications S-40, S-41 (Socket.IO)
- [ ] P9.8 Reputation S-42
- [ ] P9.9 Admin: dashboard, moderation, verification, users, rules, audit S-44 to S-48
