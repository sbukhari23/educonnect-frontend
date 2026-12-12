# API contract

Source: backend `docs/api-specification.md` and code at commit `073679c` (2026-12-12). **CONFIRMED** = built in that commit (`C` below). **DRAFT** = not built; operations come from the backend plan and paths are not named unless shown.

## Conventions

- Base paths: app routes `/api/v1`; Better Auth `/api/v1/auth`. The browser calls same-origin `/api/...`, which Next.js rewrites to the backend (`http://localhost:4000` locally).
- Cookie: `better-auth.session_token`, httpOnly, `SameSite=Lax`, `Path=/`, `Max-Age=1800`. 30 minutes of inactivity; database sliding refresh every 60 s.
- **Cookie renewal:** app routes extend the session in the database but do not re-send the cookie. Only `GET /api/v1/auth/get-session` does, so call it while the user is active.
- Trusted origin and CORS: the single value `CORS_ORIGIN` (default `http://localhost:3000`).
- Success: `{ success: true, data, meta? }`; `meta` only on lists; `204` has no body.
- Error: `{ success: false, error: { code, message, details?: [{ field, message }] } }`.
- **Better Auth routes use no envelope:** errors are `{ message, code? }`. Decide by HTTP status.
- Pagination: query `page` (≥1, default 1), `limit` (1–50, default 20); `meta: { page, limit, total }`.
- IDs are UUIDs; times are ISO 8601 UTC strings; JSON body limit 1 MB.

## Error codes

| Code | HTTP | When |
| --- | --- | --- |
| `VALIDATION_ERROR` | 400 | Bad params, query or body; has `details` |
| `BAD_REQUEST` | 400 | Rule broken (e.g. self-suspension), bad reference |
| `UNAUTHORIZED` | 401 | No, invalid or expired session |
| `FORBIDDEN` | 403 | Wrong role, suspended, not a member, archived community |
| `NOT_FOUND` | 404 | Unknown route or record |
| `CONFLICT` | 409 | Duplicate or conflicting state |
| `TOO_MANY_REQUESTS` | 429 | Lockout or rate limit |
| `SERVICE_UNAVAILABLE` | 503 | Database or storage failure |
| `INTERNAL_ERROR` | 500 | Unexpected error |

Guards: **public** · **user** (signed in and active; 401, or 403 if suspended, which also revokes sessions) · **admin** (user + admin role; 403) · **member** (user + member of an active community; 403).

## Routes (CONFIRMED `073679c`)

### Health

| Method and path | Guard | Request | Response | Errors |
| --- | --- | --- | --- | --- |
| `GET /api/v1/health` | public | | `{ status: "ok", database: "connected", pgvector: true, timestamp, uptime }` | 503 |

### Auth (Better Auth)

`AuthUser` = `{ id, name, email, emailVerified, image?, role, status, suspensionReason?, createdAt, updatedAt }`

| Method and path | Guard | Request | Response | Errors |
| --- | --- | --- | --- | --- |
| `POST /api/v1/auth/sign-up/email` | public | `name` 1–100, `email`, `password` 8–128, `role?` `student`\|`peer_mentor` | `{ token, user }` + cookie (signed in at once) | 400 first invalid field in `message`; 422 `USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL` |
| `POST /api/v1/auth/sign-in/email` | public | `email`, `password` | `{ redirect, token, user }` + cookie | 401 "Invalid email or password."; 403 suspended (may include reason); 429 locked 15 min (no time left given) |
| `POST /api/v1/auth/sign-out` | cookie | `{}` | `{ success }`; session deleted | |
| `GET /api/v1/auth/get-session` | cookie | | `{ session, user }` or `null`; re-sends the cookie | |

- The `token` in responses is not needed: the cookie carries the session. Never store it.
- Not enabled: password reset, email verification.
- Never call `update-user` to set `role` or `status` (see `docs/BACKEND_SYNC_REPORT.md`).

### Users

| Method and path | Guard | Request | Response | Errors |
| --- | --- | --- | --- | --- |
| `GET /api/v1/users/me` | user | | `{ id, name, email, role, status }` | 401; 403 |
| `PATCH /api/v1/admin/users/:userId/status` | admin | `status` `active`\|`suspended`, `suspensionReason?` 1–500 or null | `{ id, name, email, role, status, suspensionReason }` | 400 invalid or self-suspension; 401; 403; 404 |

### Communities

`CommunityRecord` = `{ id, code, name, description|null, status: "active"|"archived", createdAt, updatedAt }` · `CommunitySummary` = record + `{ memberCount, isMember }` · `MyCommunitySummary` = summary + `{ joinedAt }`

| Method and path (`/api/v1`) | Guard | Request | Response | Errors |
| --- | --- | --- | --- | --- |
| `GET /communities` | user | `search?` ≤100 (code or name), `page`, `limit` | `CommunitySummary[]`, active only, by code then name | 400; 401; 403 |
| `GET /communities/me` | user | `status?` `active`\|`archived`\|`all` (default `all`), `page`, `limit` | `MyCommunitySummary[]`, newest join first | 400; 401; 403 |
| `GET /communities/:communityId` | user | | `CommunitySummary` | 400; 401; 404 |
| `POST /communities/:communityId/membership` | user | | 201 `{ userId, communityId, joinedAt }` | 401; 404; 409 archived or already a member |
| `DELETE /communities/:communityId/membership` | user | | 204 | 401; 404 missing or not a member |
| `GET /admin/communities` | admin | `search?`, `status?` (default `all`), `page`, `limit` | `CommunitySummary[]` | 400; 401; 403 |
| `POST /admin/communities` | admin | `code` 2–32, upper-cased, `^[A-Z0-9][A-Z0-9\s\-/]*$`; `name` 2–150; `description?` ≤2000 or null | 201 `CommunityRecord` | 400; 401; 403; 409 duplicate code (ignores case) |
| `PATCH /admin/communities/:communityId` | admin | at least one of `code`, `name`, `description` | `CommunityRecord` | 400; 401; 403; 404; 409 |
| `PATCH /admin/communities/:communityId/archive` | admin | | `CommunityRecord` (safe to repeat) | 400; 401; 403; 404 |

The **member** guard exists for Phase 4 and 6 writes: 400 bad id, 404 unknown community, 403 archived or non-member.

## DRAFT routes (not built)

| Phase | Operation | Guard | Request | Response |
| --- | --- | --- | --- | --- |
| 4 | Create question | member | `title` 5–200, `body` ≤20000 (FR-025) | question |
| 4 | List questions in a community | user | sort `recent`\|`votes`, filter `unanswered`, paging | list |
| 4 | Thread detail | user | | question, answers with vote totals, comments |
| 4 | Edit or soft-delete own post | user | `body`, `title?` | post with `editedAt` |
| 4 | Answer or comment | member | `body` | post; refused when `closed` or `locked` |
| 4 | Vote on an answer (cast, switch, remove) | member | `value` -1\|1 | totals; own answer refused |
| 4 | Accept an answer | question author | | one accepted answer per question |
| 6 | Create resource (step 1) | member | title, course, `description?` | resource `awaiting_file` |
| 6 | Upload file (step 2, retryable) | member | multipart, ≤25 MB, PDF/DOCX/PPTX/TXT/PNG/JPEG/MP4 | `published` resource |
| 6 | List, edit, soft-delete resources; signed preview and download | user (owner for edit) | type filter | signed URL, 300 s default |
| 5 | `GET /api/v1/search` | user | `communityId?`, `type?` `question`\|`answer`\|`resource`; query name not set | results; keyword fallback when AI fails or after 50 AI requests a day |

Error codes for DRAFT routes follow the table above; the AI quota response is not defined yet (Q-7).
