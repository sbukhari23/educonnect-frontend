# LOG
Format: date · done · next · human needed. Keep the last 15 lines; fold older ones into one summary line at the top.

2026-12-08 · done P0 (plan split, CLAUDE.md, CONTEXT.md, tracker files, design inputs in docs/design) · next P1.1 scaffold Next.js · human: push this repo; answer Q-1 to Q-3 with Hassan
2026-12-08 · added docs/specs/SRS.md and SDS.md (reference copies) · next P1.1 · human: commit and push docs/specs
2026-12-09 · P0.10 plan revision 2 (backend MVP alignment, Better Auth, MVP/post-MVP split) · next P1.1 · human: commit + push; clone educonnect-backend next to this repo; send C-1..C-6, Q-2..Q-7 to Hassan
Old plan files to delete (P0.11): docs/plan/03-scaffold.md 04-ui-kit.md 05-shells.md 06-data.md 07-features.md 08-integration.md 09-quality.md 10-release.md
2026-12-09 · SRS conformed to backend MVP (votes, ZIP, closed state, Better Auth); docs/specs/SRS.md regenerated; plan and tracker updated for up/down votes · next P1.1 · human: commit + push
2026-12-09 · P0.11 settings + old plan files removed (chore/p0-11); P1.1 Next 16.5.1 app scaffolded, typecheck/lint/build pass; backend cloned, CONTEXT updated · next P1.2 Tailwind v3 + tokens · human: commit + push both branches; run pnpm approve-builds if pnpm warns
2026-12-09 · P1.2 Tailwind 3.4 + tokens.css + Inter/JetBrains Mono via next/font; build passes · next P1.3 · human: none
2026-12-09 · P1.3 ESLint (a11y, import sort), Prettier+Tailwind, noUncheckedIndexedAccess, Vitest token-rules test, scripts incl. check · next P1.4 · human: none
2026-12-09 · P1.4 Vitest 5 + jsdom + Testing Library + user-event + vitest-axe, smoke test passes · next P1.5 · human: none
2026-12-09 · P1.5 Playwright mobile-360 + desktop-1440 (mocks, build+start) + live project, axe; 4 e2e pass; live not run (needs backend) · next P1.6 · human: none
2026-12-09 · P1.6 Zod env (lib/env.ts), /api rewrite to BACKEND_ORIGIN (skipped with mocks), security headers + CSP, .env.example; check + e2e pass · next P1.7 · human: none
2026-12-09 · P1.7 GitHub Actions CI (check, build, e2e mocks), unverified until pushed · next P1.8 Vercel (human) · human: push branches, open PR, connect Vercel
2026-12-12 · Spec and backend sync: CONTRACT.md from backend 073679c, limits/types, plan updated (auth path /api/v1/auth, reset post-MVP), backend review report · next P2.1 · human: send report to Hassan, decide C-8
2026-12-12 · Imported backend docs (CONTRACT rebuilt, docs/backend/ summaries); backend unchanged at 073679c; MSW still not built (P4.5) · next P2.1 · human: send report to Hassan, confirm C-8
2026-12-14 · Q&A routes synced into CONTRACT.md, types and backend summaries (backend d80a7db) · next P2.1 · human: push chore/spec-sync when ready
2026-12-14 · PR #2 merged; backend report sent to Hassan; context updated · next P2.1 · human: P1.8 Vercel, Hassan's reply (blockers, C-8)
2026-12-14 · P2.1 C:/Program Files/Git/dev/components gallery (theme toggle, foundations demo, 404 in production), unit + e2e axe pass · next P2.2 · human: none
2026-12-14 · P2.2 Button (4 variants, 3 sizes, loading), IconButton, Link; lib/cn.ts; cva, tailwind-merge 2, lucide added · next P2.3 · human: none
2026-12-14 · P2.3 TextField, PasswordField (+strength), Textarea (counter from limits), native Select, Checkbox, RadioGroup, Switch, FieldError · next P2.4 · human: none
2026-12-14 · P2.4 InlineAlert, Banner, Toast (Radix, errors stay), Badge, StatusChip, AiLabel; radix-ui added · next P2.5 · human: none
2026-12-14 · P2.5 Card, Avatar (presence), Tag, EmptyState, Skeleton, Spinner, ProgressBar · next P2.6 · human: none
2026-12-14 · P2.6 Dialog, Sheet, ConfirmDialog, Popover, Menu, Tabs, Breadcrumbs, Pagination/LoadMore (Radix) · next P2.7 · human: none
2026-12-14 · P2.7 FileDropzone (limits.ts), VoteControl, MarkdownEditor + sanitised Markdown; react-markdown, rehype-sanitize added · next P2.8 · human: none
2026-12-14 · P2.8 Kit review at 360/1440/320, light and dark, axe incl. open overlays, 44 px targets; KIT-1..4 fixed; 50 unit + 16 e2e pass · next P3.1 · human: none
2026-12-14 · P3.1 MVP route placeholders, lib/routes.ts, lib/features.ts (all off) · next P3.2 · human: none
2026-12-14 · P3.2 Public shell: skip link, Log in/Register, legal footer · next P3.3 · human: none
2026-12-14 · P3.3 Workspace shell (top bar, sidebar/rail, bottom tabs, log out), lib/auth client + mock session; better-auth added · next P3.4 · human: none
2026-12-14 · P3.4 Admin shell (Administrator header, Communities nav, back to workspace) · next P3.5 · human: none
2026-12-14 · P3.5 proxy.ts cookie check, server session guard, admin 403, suspended redirect, mock sign-in; unit + e2e pass (live backend not run) · next P3.6 · human: none
2026-12-14 · P3.6 loading/error/not-found states, offline banner, server-waking notice; P3 done, 84 unit + 28 e2e pass · next P4.1 · human: none
2026-12-14 · P4.1 contract checked against backend d80a7db (unchanged); Q-9 logged for resource/search shapes · next P4.2 · human: none
2026-12-14 · P4.2 lib/api client, ApiError, user messages, Zod response schemas · next P4.3 · human: none
2026-12-14 · P4.3 useCurrentUser, SessionWatcher (401 + renewal on activity), requireRole, cache cleared on log out; react-query added · next P4.4 · human: none
2026-12-14 · P4.4 query keys, invalidation map, communities + Q&A hooks with optimistic vote/accept/join · next P4.5 · human: none
2026-12-14 · P4.5 MSW 3 handlers for health, auth, users, communities, Q&A; ?mock=empty|error|slow|locked · next P4.6 · human: Q-9 (resource/search shapes)
2026-12-14 · P4.6 XHR upload helper (progress, cancel, retry; path and field from caller); P4 done except resource/search mocks · next P5.1 · human: Q-9, push P4
2026-12-14 · P5.1 landing, register, log in, suspended, legal (mocks); heading weight fixed · next P5.2 · human: review draft legal text
2026-12-15 · P6.1 Browse courses, community page shell and tabs, Home with My courses (mocks) · next P6.2 · human: none
2026-12-15 · P6.2 Admin courses: list, search, filter, create, edit, archive (mocks) · next P7.1 · human: none
2026-12-15 · P7.1 Question list: sort, unanswered filter, states (mocks) · next P7.2 · human: none
2026-12-15 · P7.2 Ask a question: limits, Markdown preview, draft autosave, non-member and archived states (mocks) · next P7.3 · human: none
2026-12-15 · P7.3 Question thread: answers, comments, votes, accept, edit/delete, close/lock (mocks) · next P8.1 · human: none
2026-12-15 · P8.1 Resource library with type filter; provisional resource and search data layer and mocks (Q-9) · next P8.2 · human: none
2026-12-15 · P8.2 Upload resource: two steps, progress, cancel, retry keeps details (mocks) · next P8.3 · human: none
2026-12-15 · P8.3 Resource detail: preview, download with fresh link, edit/delete own (mocks) · next P8.4 · human: none
2026-12-15 · P8.4 Search: AI-ranked and keyword modes, filters, no-results ask prompt (mocks) · next P9.1 · human: none
- 2026-12-15 · Synced search to backend 9d9127a (real contract, Q-7 answered); resources hidden against real backend behind features.resources; no database here, so live wiring (P5.2, P6.3, P7.4, P8.6) still needs Postgres + pgvector
2026-12-15 · P9.1 checked, blocked (backend has no email verification or reset) · next live wiring P5.2/P6.3/P7.4/P8.6 or PQ.1 (need Postgres + pgvector) · human: ask Hassan to enable verification/reset, or pick another task
- 2026-12-16 · Resources synced to backend 7888189 (mocks, tests pass); UI feedback phase 1 of 5 · next phase 2 navigation · human: none
- 2026-12-16 · UI feedback phase 2 of 5: My courses page with filter, Back buttons (185 unit, 60 e2e pass) · next phase 3 shadcn/ui + Google Sans · human: none
- 2026-12-16 · Added admin Unarchive (mocks only) · next phase 3 shadcn/ui + Google Sans · human: ask Hassan for PATCH /admin/communities/:id/unarchive
- 2026-12-16 · UI feedback phase 3 of 5: Google Sans, shadcn styling (186 unit, 60 e2e pass) · next phase 4 posts · human: none
- 2026-12-16 · UI feedback phase 4 of 5: post labels, comment indent, three-dot menus, new-tab links · next phase 5 WYSIWYG editor · human: none
- 2026-12-16 · UI feedback phase 5 of 5: rich text editor (190 unit, 67 e2e pass) · next test checklist for Hassan · human: none
- 2026-12-17 · Addresses without https (chatgpt.com) are now links in posts · next test checklist for Hassan, PQ tasks · human: Hassan to block role change via update-user
- 2026-12-17 · An unfinished upload can be retried on its resource page (192 unit, 67 e2e pass) · next test checklist for Hassan, PQ tasks · human: unfinished uploads are not listed anywhere (backend lists published only)
- 2026-12-17 · New landing hero; login/register use "Email" and you@email.com (192 unit, 67 e2e pass) · next test checklist for Hassan, PQ tasks · human: review the landing page
- 2026-12-17 · Fixed uploads over 10 MB or slower than 30 s failing on a real backend (Next.js forwarding limits); 194 unit, 67 e2e pass · next Hassan retries his upload · human: landing page branch feat/landing-hero awaits review
- 2026-12-17 · Non-members can open courses to read; upload shows "Saving the file" after sending · next Hassan checks on real backend · human: none
- 2026-12-17 UI pass: tablet sidebar, long-text overflow, admin header on phones, search excerpts, PDF new-tab link. Next: push/PR if approved. Human: check PDF preview on a real phone.
