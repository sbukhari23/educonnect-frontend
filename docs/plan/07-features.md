## 7. Phase 5: Features

### 7.1 Recipe for every feature task (follow exactly)
1. `grep` the screen rows in `docs/design/SCREENS.md` and the matching `UI_Specification.md` section; view the Mobile and Desktop PNGs; grep the cited FR ids in `docs/specs/SRS.md` only if behaviour is unclear, and read only the matching lines.
2. List the states to build (5 standard + extras) at the top of the PR description.
3. Add or confirm endpoints in CONTRACT.md and MSW handlers.
4. Build in `features/<area>/`: `components/`, `hooks/`, `api.ts`, `schemas.ts`; route file in `app/` stays thin.
5. Tests: unit for schemas and hooks; component test per state with axe; one Playwright path for the main action.
6. Check at 360 px and 1440 px; keyboard only; dark mode.
7. Self-review checklist (below). Failures → ISSUES.md, fix, then `[x]`.

**Self-review checklist:** FR ids covered · all states · tokens only, no arbitrary values · labels, focus, 44 px targets, Esc closes dialogs · no overflow at 360 · copy plain, no university name, AI labelled · errors say what happened and what to do · no console errors.

### 7.2 Feature notes (only what the screens and spec don't already say)

| Task | Notes |
| --- | --- |
| P5.1 | Register: name, email, password + strength meter, role Student / Peer Mentor, Terms checkbox (records version). No affiliation step. Check-email: resend with cooldown. Verify: success → login; expired → resend. |
| P5.2 | Login: one generic error, focus moves to it; after 5 failures show 15-min lockout timer. Suspended page shows reason. Legal pages: long-form readable layout. |
| P5.3 | 3-step stepper with Skip: courses (search by code), profile basics, suggestions (communities, mentors). |
| P5.4 | Per-field visibility toggles; avatar JPG/PNG with crop; public profile shows only visible fields + Message, Block, Report. |
| P5.5 | Notification prefs by type, DM privacy, presence, theme, password, delete account (confirm dialog). |
| P5.6–5.7 | Search ranks by meaning; "Summarise results" → AI label + source links; keyword-fallback banner when AI is down; daily AI limit message; no-results suggestions. |
| P5.8 | Join/leave with confirm; only members post; request community form. |
| P5.9 | Ask: guidelines modal first time; similar threads panel while typing (debounced); AI tags editable; draft autosave (localStorage); limits from `lib/limits.ts`. |
| P5.10 | Upvote only; accept (author); verify (Peer Mentor/Admin, FR-117); comments; AI thread summary with Report; held state visible only to author with Edit/Delete. |
| P5.11 | Two-step upload (request URL → upload to storage → confirm); progress; retry keeps metadata; similar-file dialog; inline preview for PDF/images. |
| P5.12–5.13 | Unique name check; join type open/approval; public/private (FR-116); goals with progress; AI-extracted tasks need accept. |
| P5.14 | Reject past start; Jitsi room from backend room link via `@jitsi/react-sdk`; audio-only / chat-only switches; permission-denied state; end page: optional check-in, AI summary labelled. |
| P5.15–5.16 | Only verified mentors listed; request disabled without free slot; duplicate pending blocked; 72-h expiry countdown; rate after completion; mentor hub availability grid with slot validation; unverified mentor → verification CTA. |
| P5.17 | Real-time: sent/read marks, presence, unread counts, disconnected banner + resend; message ≤ 2,000 chars; withdrawn message placeholder. |
| P5.18 | Grouped by day, filter by type, mark read, deep links; bell badge live via socket. |
| P5.19 | Privileges locked/unlocked with requirement text (thresholds from API); report reasons; one report per item; block confirm; appeal form on removed content. |
| P5.20–5.24 | Admin only. Queue with AI reason; Remove needs a reason; keyboard A/R/D, Esc; cannot suspend self or last admin; audit log filters by date, user, action. |
