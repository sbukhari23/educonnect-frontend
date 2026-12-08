## 2. Task list (copy into docs/TRACKER.md)

```markdown
# TRACKER
## P0 Bootstrap → 00-bootstrap.md
- [ ] P0.1 Copy design inputs into docs/design
- [ ] P0.2 Split plan into docs/plan
- [ ] P0.3 CLAUDE.md
- [ ] P0.4 CONTEXT.md
- [ ] P0.5 TRACKER.md
- [ ] P0.6 DECISIONS, LOG, ISSUES
- [ ] P0.7 .claude/settings.json
- [ ] P0.8 .gitignore
- [ ] P0.9 Commit bootstrap
## P1 Scaffold and tooling → 03-scaffold.md
- [ ] P1.1 Create Next.js app (TS, App Router, ESLint, pnpm)
- [ ] P1.2 Tailwind v3 + tokens.css + fonts
- [ ] P1.3 Lint, format, strict TS, path aliases, scripts
- [ ] P1.4 Vitest + Testing Library
- [ ] P1.5 Playwright + axe
- [ ] P1.6 Env handling (lib/env.ts)
- [ ] P1.7 GitHub Actions CI
- [ ] P1.8 Vercel project + preview deploys
## P2 UI kit → 04-ui-kit.md
- [ ] P2.1 /dev/components gallery route (dev only)
- [ ] P2.2 Button, IconButton, Link
- [ ] P2.3 Text field, Password field, Textarea, Select, Checkbox, Radio, Switch, Field error
- [ ] P2.4 Inline alert, Toast, Banner, Badge, Status chip, AI label
- [ ] P2.5 Card, Avatar, Tag/Chip, Empty state, Skeleton, Spinner, Progress bar
- [ ] P2.6 Dialog, Confirm dialog, Sheet, Popover, Menu, Tabs, Breadcrumbs, Pagination
- [ ] P2.7 File dropzone, Vote control, Rich-text editor (minimal), Date/time input
- [ ] P2.8 Kit review: a11y + 360 px + dark mode
## P3 Shells and routing → 05-shells.md
- [ ] P3.1 Route map and folders
- [ ] P3.2 Public shell
- [ ] P3.3 Workspace shell (top bar, sidebar, bottom tabs, avatar menu)
- [ ] P3.4 Admin shell
- [ ] P3.5 Auth guard, role gate, session timeout
- [ ] P3.6 Global loading, error, not-found pages
## P4 Data layer → 06-data.md
- [ ] P4.1 docs/api/CONTRACT.md draft from SDS Table 5.5
- [ ] P4.2 lib/api client, errors, types
- [ ] P4.3 Auth session handling (per Q-1)
- [ ] P4.4 TanStack Query setup + query keys
- [ ] P4.5 MSW mocks + seed data
- [ ] P4.6 Socket.IO client + event types
## P5 Features → 07-features.md (each: build all states, tests, a11y check)
- [ ] P5.1 Auth: S-01 Landing, S-02 Register, S-03 Check email, S-04 Verified/expired
- [ ] P5.2 Auth: S-05 Log in, S-06 Forgot/reset, S-07 Suspended, S-08 Legal pages
- [ ] P5.3 Onboarding S-09 (3 steps)
- [ ] P5.4 Profile: S-10, S-11, S-12
- [ ] P5.5 Settings S-13
- [ ] P5.6 Home S-14
- [ ] P5.7 Search S-15, S-16
- [ ] P5.8 Communities S-17, S-18, S-19
- [ ] P5.9 Q&A list and ask: S-20, S-21
- [ ] P5.10 Thread S-22, held state S-23
- [ ] P5.11 Resources S-24, S-25, S-26
- [ ] P5.12 Groups S-27, S-28, S-29, S-31
- [ ] P5.13 Goals and tasks S-30
- [ ] P5.14 Sessions S-32, S-33 (Jitsi), S-34
- [ ] P5.15 Mentors S-35, S-36, S-37
- [ ] P5.16 Mentorships S-38, Mentor hub S-39
- [ ] P5.17 Messages S-40 (realtime)
- [ ] P5.18 Notifications S-41 + top-bar bell
- [ ] P5.19 Reputation S-42, Report/Block/Appeal S-43
- [ ] P5.20 Admin dashboard S-44
- [ ] P5.21 Moderation queue S-45 (keyboard A/R/D)
- [ ] P5.22 Mentor verification S-46
- [ ] P5.23 Users and communities S-47
- [ ] P5.24 Point rules + audit log S-48
## P6 Backend integration → 08-integration.md
- [ ] P6.1 Contract check with Hassan, route group by route group
- [ ] P6.2 Switch auth to real API
- [ ] P6.3 Switch each feature (mock flag per area)
- [ ] P6.4 Socket.IO against real server
- [ ] P6.5 Uploads against Supabase Storage flow
## P7 Quality → 09-quality.md
- [ ] P7.1 E2E: flows F1–F10
- [ ] P7.2 Accessibility audit (axe + keyboard + screen reader spot check)
- [ ] P7.3 Performance budgets (Lighthouse, bundle size)
- [ ] P7.4 Responsive sweep 360 / 768 / 1440
- [ ] P7.5 Security review (XSS, tokens, headers)
- [ ] P7.6 Requirement trace table
## P8 Release → 10-release.md
- [ ] P8.1 Production deploy
- [ ] P8.2 README + developer guide
- [ ] P8.3 Evidence pack for the FYP report
```
