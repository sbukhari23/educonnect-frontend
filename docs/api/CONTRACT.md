# API contract

Source: backend `docs/api-specification.md` and code at commit `9d9127a` (Phases 1–5; only search is new since `d80a7db`). **CONFIRMED** = built; `073679c` sections are unchanged in `d80a7db`. **DRAFT** = not built; operations come from the backend plan and paths are not named unless shown.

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

## Q&A (CONFIRMED `d80a7db`)

`Author` = `{ id, name, role }`
`Question` = `{ id, communityId, title, body, status, threadState: "open"|"closed"|"locked", createdAt, editedAt|null, isEdited, author, answerCount, voteScore, hasAcceptedAnswer }` (`voteScore` is the sum over its answers)
`Comment` = `{ id, communityId, parentId, body, createdAt, editedAt|null, isEdited, author }`
`Answer` = `{ id, communityId, questionId, body, createdAt, editedAt|null, isEdited, acceptedAt|null, isAccepted, voteScore, userVote: -1|1|null, author, comments: Comment[] }`
`Thread` = `Question & { comments: Comment[], answers: Answer[] }`; answers are accepted first, then by score, then oldest. Not paginated.

Limits: `title` 5–200, `body` 1–20000, both trimmed. Bodies are stored as sent; render and sanitise on the client. Reading needs only a signed-in user; posting and voting need membership of an active community. All routes can answer 400 and 401.

| Method and path (`/api/v1`) | Who | Request | Response | Errors |
| --- | --- | --- | --- | --- |
| `POST /communities/:communityId/questions` | member | `title`, `body` | 201 `Question` | 403; 404 |
| `GET /communities/:communityId/questions` | user | `sort?` `recent` (default)\|`votes`, `unanswered?` `true`\|`false`, `page`, `limit` | `Question[]` + `meta` | 404 |
| `GET /questions/:questionId` | user | | `Thread` | 404 |
| `PATCH /questions/:questionId` | author | `title?`, `body?` (at least one) | `Question` | 403; 404; 409 locked |
| `DELETE /questions/:questionId` | author | | 204 | 403; 404 |
| `PATCH /questions/:questionId/state` | admin (any); author (`open`↔`closed` unless locked) | `threadState` | `{ id, threadState }` | 403; 404 |
| `POST /questions/:questionId/answers` | member | `body` | 201 `Answer` | 403; 404; 409 closed or locked |
| `POST /questions/:questionId/comments` | member | `body` | 201 `Comment` | 403; 404; 409 locked |
| `PUT /questions/:questionId/accepted-answer` | asker | `answerId` | `{ questionId, answerId, acceptedAt }` | 403; 404; 409 locked |
| `DELETE /questions/:questionId/accepted-answer` | asker | | 204 | 403; 404; 409 locked |
| `PATCH /answers/:answerId` | author | `body` | `Answer` | 403; 404; 409 locked |
| `DELETE /answers/:answerId` | author | | 204 | 403; 404 |
| `POST /answers/:answerId/comments` | member | `body` | 201 `Comment` | 403; 404; 409 locked |
| `PUT /answers/:answerId/vote` | member, not the author | `value` `-1`\|`1` (casts or switches) | `{ answerId, voteScore, userVote }` | 403 own answer or not a member; 404 |
| `DELETE /answers/:answerId/vote` | user | | `{ answerId, voteScore, userVote: null }` | 404 no vote |
| `PATCH /comments/:commentId` | author | `body` | `Comment` | 403; 404; 409 locked |
| `DELETE /comments/:commentId` | author | | 204 | 403; 404 |

## DRAFT routes (not built)

| Phase | Operation | Guard | Request | Response |
| --- | --- | --- | --- | --- |
| 6 | Create resource (step 1) | member | title, course, `description?` | resource `awaiting_file` |
| 6 | Upload file (step 2, retryable) | member | multipart, ≤25 MB, PDF/DOCX/PPTX/TXT/PNG/JPEG/MP4 | `published` resource |
| 6 | List, edit, soft-delete resources; signed preview and download | user (owner for edit) | type filter | signed URL, 300 s default |
| 5 | `GET /api/v1/search` | user | `communityId?`, `type?` `question`\|`answer`\|`resource`; query name not set | results; keyword fallback when AI fails or after 50 AI requests a day |

Error codes for DRAFT routes follow the table above; the AI quota response is not defined yet (Q-7).

Checked 2026-12-14 (P4.1): backend HEAD is still `d80a7db`. Its plan names only `GET /api/v1/search`; resource paths and both response shapes are unnamed, so no types or mocks exist for them yet (Q-9).

## Search (CONFIRMED `9d9127a`)

`GET /search`, any signed-in user. Query: `q` required, trimmed, 2 to 300 characters; `communityId?` (uuid; 404 if the course does not exist); `type?` question, answer or resource; `page`, `limit` 1-50 (default 20). Removed posts, unfinished uploads and comments never appear.

`data`: `{ query, mode: "semantic" | "keyword_fallback", fallbackReason: "ai_unavailable" | "quota_exceeded" | null, notice: string | null, aiQuota: { limit: 50, used, remaining }, items }`; `meta`: `{ page, limit, total }`.
Item: `{ id, postType, community: { id, code, name }, author: { id, name, role }, parentId, parentTitle, title, snippet, score, createdAt, editedAt }`. Answers have `title: null` and point at their question with `parentId` and `parentTitle`. Fallback is not an error: the answer is 200 and `notice` holds plain-language text (answers Q-7). Errors: 400 VALIDATION_ERROR, 401, 404.

## PROVISIONAL resources (frontend assumption, 2026-12-15)

Not built by the backend (its Phase 6; plan in its `docs/implementation_plan.md` matches these steps: two-step upload, `awaiting_file`, 25 MB, signed URLs valid 300 s). Hidden unless `NEXT_PUBLIC_FEATURE_RESOURCES=1` or mocks are on. The screens and mocks use these shapes so the UI can be finished; they are in `lib/api/types.ts` ("PROVISIONAL"), `features/resources/api.ts`, `features/search/api.ts` and `mocks/handlers/`. They follow the backend plan (`docs/implementation_plan.md` phases 5 and 6). Replace with the real routes when Hassan defines them, then re-run the mocks tests.

| Route | Body or query | Answer |
| --- | --- | --- |
| `GET /communities/:id/resources` | `kind?` pdf, document, slides, text, image, video; `page`, `limit` | list of `Resource` |
| `POST /communities/:id/resources` | `title` 5-200, `description?` | `Resource` with status `awaiting_file` (step 1) |
| `POST /resources/:id/file` | multipart, field `file`, up to 25 MB, types in `lib/limits.ts` | `Resource` with status `published` (step 2; repeat to retry) |
| `GET /resources/:id` | | `Resource` |
| `PATCH /resources/:id` | `title?`, `description?` | `Resource` |
| `DELETE /resources/:id` | | 204 |
| `GET /resources/:id/url` | `disposition` inline or attachment | `{ url, expiresAt }`, valid 300 s |

`Resource` = `{ id, communityId, title, description, status, file: { name, mimeType, sizeBytes, kind } | null, uploader, createdAt, editedAt }`.

