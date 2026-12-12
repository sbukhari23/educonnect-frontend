## 3. Backend alignment (read for any data, auth or wiring task)

### 3.1 MVP scope (frontend mirrors the backend MVP)

| Area | In MVP | Not in MVP (hidden by flags) |
| --- | --- | --- |
| Auth | Register as Student or Peer Mentor (active at once, no email verification), log in, log out, 30-min idle expiry, 5-failure 15-min lockout, suspended message | Password reset, email verification, affiliation, profiles, privacy, onboarding, settings, account deletion |
| Communities | Browse/search active courses with member counts, details, join/leave, My Courses, member-only posting; Admin create/edit/archive | Community requests |
| Q&A | Ask, answer, comment, vote up or down on answers (change or remove; not own), one accepted answer, author edit (edited badge) and delete, sort recent/votes, unanswered filter | Verification badges, attachments, similar-question check, AI summary/tags, reporting |
| Resources | Two-step upload ≤ 25 MB (PDF, DOCX, PPTX, TXT, PNG, JPEG, MP4), retry keeps metadata, list with type filter, preview and download by signed URL, edit/delete own | Similar-file warning, topic collections, status notifications |
| Search | Semantic search (questions, answers, resources) with course and type filters; keyword fallback when AI is unavailable or the 50/day quota is used | Summaries, suggestions of peers or groups |
| Everything else | — | Groups, sessions, mentorship, chat, notifications, reputation, moderation, admin beyond communities |

Content is published at once in the MVP (no held state). Posts and resources still carry `status` so the held state can return later.

### 3.2 Auth model

- Better Auth with database sessions in an httpOnly cookie. No JWT or tokens in JavaScript; nothing auth-related goes in localStorage.
- **Same-origin proxy**: `next.config` rewrites `/api/:path*` → `${BACKEND_ORIGIN}/api/:path*`. The browser only talks to the frontend origin, so the session cookie is first-party (avoids Safari/Firefox third-party cookie blocking) and CORS is not needed for browser calls. Backend `trustedOrigins` must include the frontend origins (local, preview, production) — Q-3.
- Client: `createAuthClient` from `better-auth/react` in `lib/auth/client.ts` with `inferAdditionalFields` for `role` and `status`. Set `basePath: "/api/v1/auth"`. Use its `signUp.email`, `signIn.email`, `signOut`, `useSession`. No password reset in the MVP (backend does not enable it).
- Guards: `middleware.ts` only checks for the session cookie (`getSessionCookie` from `better-auth/cookies`) and redirects to `/login?next=`. Real checks happen server-side: a server helper calls `/api/v1/auth/get-session` with the incoming cookie for layouts that need the user and role. The backend enforces everything; UI gating is only for clarity.
- Expiry: call `get-session` from the client while the user is active (it is the only route that renews the cookie). On any 401 from the API, clear the query cache, keep form drafts (autosaved), and go to `/login?reason=expired&next=…`. No client idle timer in the MVP.
- Lockout and suspension: Better Auth errors carry `message` (no envelope): 429 = locked for 15 minutes, 403 = suspended → `/suspended` (see CONTRACT.md).
- Password reset (FR-009) is post-MVP: keep `/forgot-password` and `/reset-password` behind a `lib/features.ts` flag with no link to them (C-8).

### 3.3 API conventions (fill from the backend; mark each line CONFIRMED when checked)

- Base: `/api/v1` for app routes, Better Auth under `/api/v1/auth`.
- Envelope: success and error shapes from `src/utils/api-response.ts`; error codes from `src/constants/error-codes.ts`; limits from `src/constants/limits.ts`; messages from `src/constants/messages.ts` (do not copy wording blindly; UI copy follows `docs/design/A11Y_CONTENT.md`).
- IDs are UUIDs. Times are UTC ISO strings; display in the user's local time.
- Pagination, sorting and filter parameter names: copy exactly from the route schemas (Q-5).
- Validation errors: map field-level details onto form fields; unknown errors show a generic message with a retry.
- `GET /api/v1/health` is used for the "server waking" check (Render free instances sleep).

### 3.4 Contract sync procedure (task P4.1 and every Wire task)

1. In `../educonnect-backend`, read only `src/routes/index.ts` and, for the route group in hand, `src/modules/<module>/*routes*`, `*schema*` (Zod) and the service function that shapes responses. Plus the three `src/constants/` files once.
2. Update the group's section in `docs/api/CONTRACT.md`: method, path, auth/role/membership guard, request (params, query, body), response, errors. Add `Synced from backend <short commit hash> on <date>`.
3. Update `lib/api/types.ts`, the Zod response schemas, `lib/api/error-codes.ts`, `lib/limits.ts` and the MSW handlers to match. Response schemas parse in development and tests, so drift fails loudly.
4. Routes the backend has not built yet stay `DRAFT` with names taken from the backend plan; when they are built, re-sync before wiring.
5. Any mismatch with the SRS goes to DECISIONS.md as a `C-` line for the team; the frontend follows the backend for MVP behaviour unless the user says otherwise.

### 3.5 Known conflicts to raise with Hassan (seed of DECISIONS.md)

- Resolved 2026-12-09 (SRS updated to match the backend): votes are +1 or −1, changeable and removable, not on own answers (FR-029); no ZIP (FR-044); closed and locked questions both refuse new answers (FR-026).
- C-4 Terms: SDS stores terms version and acceptance time; backend user extension adds only role and status. Frontend shows the Terms checkbox; ask whether the backend records it.
- C-5 Email verification and moderation are excluded in the MVP (FR-003, BR-1, SS-9). Frontend follows; the SRS stays as the full target.
- C-6 Home: no endpoint lists recent or unanswered questions across a user's courses. MVP Home shows My Courses and search; ask for a feed endpoint.
