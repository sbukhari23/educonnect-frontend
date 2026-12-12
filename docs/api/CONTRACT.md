# API contract

Synced from backend commit `073679c` on 2026-12-12 (Phases 1–3 built). Sections marked **DRAFT** are not built yet; names come from the backend plan and may change.

## Conventions

- Browser calls same-origin `/api/...`; Next.js rewrites to the backend. App routes: `/api/v1/...`. Better Auth: `/api/v1/auth/...` (**not** `/api/auth`).
- Session: httpOnly cookie `better-auth.session_token`, `Max-Age=1800`, `SameSite=Lax`.
- Success: `{ success: true, data, meta? }`. `204` has no body.
- Error (app routes): `{ success: false, error: { code, message, details?: [{ field, message }] } }`.
- Error (Better Auth routes): `{ message, code? }`, no envelope. Map by HTTP status; several have no `code`.
- Codes: `VALIDATION_ERROR` 400 · `BAD_REQUEST` 400 · `UNAUTHORIZED` 401 · `FORBIDDEN` 403 · `NOT_FOUND` 404 · `CONFLICT` 409 · `TOO_MANY_REQUESTS` 429 · `SERVICE_UNAVAILABLE` 503 · `INTERNAL_ERROR` 500.
- Lists: query `page` (≥1, default 1), `limit` (1–50, default 20); `meta: { page, limit, total }`.
- IDs are UUIDs; times are ISO 8601 UTC strings. JSON body limit 1 MB.

## Health

`GET /api/v1/health` (public) → `{ status: "ok", database: "connected", pgvector: true, timestamp, uptime }`; `503` if the database or pgvector is unavailable.

## Auth (Better Auth)

| Call | Body | Success | Errors |
| --- | --- | --- | --- |
| `POST /api/v1/auth/sign-up/email` | `name` 1–100, `email`, `password` 8–128, `role?` `student`\|`peer_mentor` | 200, sets cookie (signed in at once) | 400 first invalid field as `message` (no field details); 422 `USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL` |
| `POST /api/v1/auth/sign-in/email` | `email`, `password` | 200, sets cookie | 401 "Invalid email or password."; 403 suspended (message may include the reason); 429 locked for 15 minutes (no time left given) |
| `POST /api/v1/auth/sign-out` | `{}` | 200 | |
| `GET /api/v1/auth/get-session` | | 200 `{ user, session }` or `null` | |

- `user` includes `id, name, email, role, status`.
- **Cookie refresh:** only `get-session` re-sends the cookie. App routes extend the session in the database but do not renew the cookie, so the client must call `get-session` while the user is active, or the user is signed out 30 minutes after logging in.
- Password reset and email verification are **not enabled** (no `/forget-password` flow in the MVP).
- Do not call `/update-user` for role or status (see `docs/BACKEND_SYNC_REPORT.md`).

## Users

- `GET /api/v1/users/me` (signed in) → `{ id, name, email, role, status }`. 401; 403 once if suspended (sessions are then revoked).
- `PATCH /api/v1/admin/users/:userId/status` (admin) body `{ status: "active"|"suspended", suspensionReason?: string|null }` (reason 1–500) → `{ id, name, email, role, status, suspensionReason }`. 400 on self-suspension; 404.

## Communities

`CommunityRecord` = `{ id, code, name, description|null, status: "active"|"archived", createdAt, updatedAt }`
`CommunitySummary` = `CommunityRecord & { memberCount, isMember }` · `MyCommunitySummary` = `CommunitySummary & { joinedAt }`

| Method and path (`/api/v1`) | Guard | Request | Response | Errors |
| --- | --- | --- | --- | --- |
| `GET /communities` | signed in | `search?` ≤100, `page`, `limit` | `CommunitySummary[]` (active only, by code) | |
| `GET /communities/me` | signed in | `status?` `active`\|`archived`\|`all` (default `all`), `page`, `limit` | `MyCommunitySummary[]`, newest join first | |
| `GET /communities/:id` | signed in | | `CommunitySummary` | 404 |
| `POST /communities/:id/membership` | signed in | | 201 `{ userId, communityId, joinedAt }` | 404; 409 archived or already a member |
| `DELETE /communities/:id/membership` | signed in | | 204 | 404 missing or not a member |
| `GET /admin/communities` | admin | `search?`, `status?` (default `all`), `page`, `limit` | `CommunitySummary[]` | 403 |
| `POST /admin/communities` | admin | `code` 2–32 (upper-cased; `^[A-Z0-9][A-Z0-9\s\-/]*$`), `name` 2–150, `description?` ≤2000 | 201 `CommunityRecord` | 400; 409 duplicate code (ignores case) |
| `PATCH /admin/communities/:id` | admin | at least one of `code`, `name`, `description` | `CommunityRecord` | 400; 404; 409 |
| `PATCH /admin/communities/:id/archive` | admin | | `CommunityRecord` | 404 |

Posting and uploading (not built yet) will answer 403 for non-members and for archived communities.

## Q&A — DRAFT (backend Phase 4)

Questions (create, list per community with sort `recent`\|`votes` and filter `unanswered`, thread detail, author edit and delete), answers and comments, vote `-1`\|`1` (change or remove; not own), one accepted answer. Title 5–200, body ≤20000 (FR-025). `thread_state` `open`\|`closed`\|`locked`; closed and locked take no new answers (FR-026). Paths and field names are not fixed.

## Resources — DRAFT (backend Phase 6)

Two steps: create metadata, then multipart upload. PDF, DOCX, PPTX, TXT, PNG, JPEG, MP4; ≤25 MB (FR-044). Preview and download by short-lived signed URL (300 s default). Paths and field names are not fixed.

## Search — DRAFT (backend Phase 5)

`GET /api/v1/search` with `communityId?` and `type?` `question`\|`answer`\|`resource`; keyword fallback; 50 AI requests per user per day (BR-10). Query name and how the mode is reported are open (Q-7).
