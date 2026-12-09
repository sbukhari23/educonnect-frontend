## 2. Task list (docs/TRACKER.md)

`B-Pn` = backend phase n in Hassan's progress file (B-P2 auth, B-P3 communities, B-P4 Q&A, B-P5 search, B-P6 resources). A "Wire" task can start only when its backend phase is done; until then mark it `[!] waiting B-Pn`.

```markdown
# TRACKER
## P0 Bootstrap → 00-bootstrap.md
- [x] P0.1–P0.9 Docs, context system, design inputs, specs
- [x] P0.10 Plan revision 2 (backend MVP alignment)
## P1 Scaffold and tooling → 04-scaffold.md
- [x] P1.1 Next.js app (TS, App Router, ESLint, pnpm, Node 22)
- [x] P1.2 Tailwind v3 + tokens.css + fonts
- [ ] P1.3 Lint, format, strict TS, aliases, scripts, no-arbitrary-values check
- [ ] P1.4 Vitest + Testing Library + vitest-axe
- [ ] P1.5 Playwright + axe (mock and live projects)
- [ ] P1.6 Env validation + /api rewrite to BACKEND_ORIGIN + security headers
- [ ] P1.7 GitHub Actions CI
- [ ] P1.8 Vercel project (human step) → docs/DEPLOY.md
## P2 UI kit → 05-ui-kit.md
- [ ] P2.1 /dev/components gallery (dev only)
- [ ] P2.2 Button, IconButton, Link
- [ ] P2.3 Form fields: Text, Password, Textarea (with counter), Select, Checkbox, Radio, Switch, Field error
- [ ] P2.4 Feedback: Inline alert, Toast, Banner, Badge, Status chip, AI label
- [ ] P2.5 Display: Card, Avatar, Tag, Empty state, Skeleton, Spinner, Progress bar
- [ ] P2.6 Overlays and navigation: Dialog, Confirm dialog, Sheet, Popover, Menu, Tabs, Breadcrumbs, Pagination/Load more
- [ ] P2.7 Domain: File dropzone, Vote control, Markdown editor + safe renderer
- [ ] P2.8 Kit review (a11y, 360 px, dark)
## P3 Shells and routing → 06-shells.md
- [ ] P3.1 Route map, feature flags (lib/features.ts)
- [ ] P3.2 Public shell
- [ ] P3.3 Workspace shell (MVP navigation)
- [ ] P3.4 Admin shell
- [ ] P3.5 Route guards (middleware cookie check + server session check), role gate
- [ ] P3.6 Loading, error, not-found, offline and "server waking" states
## P4 Data layer → 07-data.md
- [ ] P4.1 docs/api/CONTRACT.md: conventions + all MVP route groups (synced from backend where built, DRAFT otherwise)
- [ ] P4.2 lib/api client, ApiError, error-codes, limits
- [ ] P4.3 Better Auth client + session hooks
- [ ] P4.4 TanStack Query setup, keys, invalidation map
- [ ] P4.5 MSW handlers + seed data for all MVP groups, state switches
- [ ] P4.6 Upload helper with progress, cancel and retry
## P5 MVP Auth → 08-mvp-features.md (needs B-P2 to wire)
- [ ] P5.1 Build S-01 Landing, S-02 Register, S-05 Log in, S-06 Forgot + reset, S-07 Suspended, S-08 Legal (mocks)
- [ ] P5.2 Wire auth to backend; e2e live: register → log in → reset → log out; lockout; 401/403 handling
## P6 MVP Communities → 08-mvp-features.md (needs B-P3 to wire)
- [ ] P6.1 Build S-17 Browse, S-18 Community home (Q&A and Resources tabs), My Courses in nav, S-14 Home (MVP)
- [ ] P6.2 Build admin communities: create, edit, archive (S-47 communities tab)
- [ ] P6.3 Wire communities + admin; e2e live
## P7 MVP Q&A → 08-mvp-features.md (needs B-P4 to wire)
- [ ] P7.1 Build S-20 Question list (sort, unanswered filter)
- [ ] P7.2 Build S-21 Ask question (draft autosave, limits)
- [ ] P7.3 Build S-22 Thread: answers, comments, votes, accept, edit/delete, closed/locked state
- [ ] P7.4 Wire Q&A; e2e live
## P8 MVP Resources and Search → 08-mvp-features.md (needs B-P6, B-P5 to wire)
- [ ] P8.1 Build S-24 Resource library (type filter)
- [ ] P8.2 Build S-25 Upload (two-step, progress, retry keeps metadata)
- [ ] P8.3 Build S-26 Resource detail (preview, download, edit/delete own)
- [ ] P8.4 Build S-15 Search + S-16 No results (semantic/keyword mode banner, quota message, filters)
- [ ] P8.5 Wire resources; e2e live
- [ ] P8.6 Wire search; e2e live incl. keyword fallback
## PQ MVP quality and release → 10-quality-release.md
- [ ] PQ.1 E2E smoke flow (backend plan section 5) against local backend
- [ ] PQ.2 Accessibility audit (axe + keyboard + screen reader spot check)
- [ ] PQ.3 Performance (Lighthouse, bundle budgets)
- [ ] PQ.4 Responsive sweep 360 / 768 / 1440
- [ ] PQ.5 Security review
- [ ] PQ.6 Requirement trace (MVP FRs)
- [ ] PQ.7 Production deploy (Vercel + Render + Supabase), smoke test, tag v0.1.0-mvp
## P9 Post-MVP (only after PQ.7, one area at a time, each needs its backend phase) → 09-post-mvp.md
- [ ] P9.1 Email verification S-03, S-04 + affiliation (when backend adds it)
- [ ] P9.2 Profiles, onboarding, settings S-09 to S-13
- [ ] P9.3 Community requests S-19; Q&A extras: verification badge, attachments, similar questions, AI summary, auto-tags
- [ ] P9.4 Moderation for authors S-23, report/block/appeal S-43
- [ ] P9.5 Study groups and sessions S-27 to S-34
- [ ] P9.6 Mentorship S-35 to S-39
- [ ] P9.7 Messages and notifications S-40, S-41 (Socket.IO)
- [ ] P9.8 Reputation S-42
- [ ] P9.9 Admin: dashboard, moderation, verification, users, rules, audit S-44 to S-48
```
