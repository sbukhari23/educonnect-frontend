# Backend sync report

- **Backend commit reviewed:** `d80a7db` (main, Phases 1–4)
- **Frontend commit:** `7c12fc5` (branch `chore/spec-sync`)
- **Date:** 2026-12-14
- **Compared with:** SRS v1.0 and SDS v1.0 (December 2026), `docs/specs/` in the frontend repo

The review was done by reading the code. The backend tests were not run and nothing in the backend was changed. The role problem (row 1) was also reproduced in a separate throwaway project using `better-auth` 1.7.30 with the same options and an in-memory database.

**Second check (2026-12-12):** `git pull` brought no new commits, so the backend is still at `073679c`. No rows are resolved yet. The backend docs were read in full for the parts not covered before; that added row 16 and one line in section 1.

**Third check:** the backend moved to `d80a7db` (Phase 4, Q&A). No file for sign-in, roles, sessions or the admin seed changed, so rows 1–16 are all still open. Rows 17–23 come from the new Q&A code, read but not run.

## Fix first

1. **Any signed-in user can make themselves admin.**
2. **Passwords are hashed with scrypt, not bcrypt or Argon2.**

## 1. Outdated document copies

`docs/SRS.pdf` and `docs/SDS.pdf` are linked from your docs but are not in the repository (`.gitignore` excludes `*.pdf`), so they could not be compared. Your Markdown docs describe an older SDS. Please put the final v1.0 PDFs in `docs/` and update:

| File | Outdated text | Final v1.0 |
| --- | --- | --- |
| `docs/database.md` lines 5, 26–31, 262 and `docs/erd/*.png` | 32 tables, old figures and page numbers, `EduConnect_Schema.sql` note | 33 tables, 277 columns, 67 foreign keys; includes `auth_account` |
| `AGENTS.md` line 126 | "full 32-table ERDs" | 33 tables |
| `docs/implementation_plan.md` line 20, `docs/decisions.md` line 26 | "SDS custom JWT + `user_session` + `auth_token`" design | The SDS now specifies Better Auth database sessions |

`docs/api-specification.md` also says sign-up and sign-in return `{ user, session, token }`. With `better-auth` 1.7.30, sign-up returns `{ token, user }` and sign-in `{ redirect, token, user }`; only `get-session` returns `session`.

Also new in v1.0: SRS Appendix C (traceability) and SDS section 3.2 (scalability).

## 2. Mismatches

| # | Item | Doc reference | Backend now | Needed change | Severity |
| --- | --- | --- | --- | --- | --- |
| 1 | Role can be changed by its owner | FR-001, FR-011, FR-115, NFR-16, BR-1 | `src/modules/auth/auth.config.ts:96-101` declares `role` with `input: true`. The hook checks only sign-up, so `POST /api/v1/auth/update-user {"role":"admin"}` returns 200 and the user is admin | In the `before` hook, reject `role` on `/update-user` (and check `name` length and `image` there too). Add a test. Check existing accounts for unexpected admins | **Blocker** |
| 2 | Password hash algorithm | NFR-14, FR-010, EIR-16 | `auth.config.ts:83-89` sets no `password.hash`, so Better Auth uses scrypt | Set `emailAndPassword.password.hash` and `verify` to Argon2 or bcrypt. Recreate existing test accounts | **Blocker** |
| 3 | Session cookie is not renewed | FR-008, NFR-15 (30 minutes of *inactivity*) | `src/middleware/auth.middleware.ts:56` calls `auth.api.getSession` and drops the returned cookie. The cookie has `Max-Age=1800`, so an active user is signed out 30 minutes after logging in unless the client calls `get-session` | Call `getSession` with `returnHeaders: true` and forward `Set-Cookie`. Add a test | Mismatch |
| 4 | Admin seed defaults | NFR-14, `AGENTS.md` rule on secrets | `src/db/seed.ts:29-30` falls back to `admin@educonnect.edu` / `Admin1234!`; lines 44–53 promote any existing account with that email | Require both variables, refuse to run in production without them, and do not promote an account someone else registered | Mismatch |
| 5 | Suspension reason | FR-108, BR-7 | `src/modules/auth/auth.schemas.ts:10-16`: reason is optional | Require a reason when `status` is `suspended` | Mismatch |
| 6 | Suspension shown before the password is checked | FR-006, FR-007 | `auth.config.ts:157-162`: anyone who knows an email learns it is suspended and sees the reason. The 429 lockout also shows that the account exists | Check the password first, then report suspension | Mismatch |
| 7 | No audit log for admin actions | FR-114, NFR-20, SDS `audit_log` | Suspend (`auth.routes.ts:30`) and community create, edit, archive (`community.routes.ts:111, 122, 139`) record nothing | Add `audit_log` and write to it, or note it as post-MVP | Mismatch |
| 8 | Terms acceptance not recorded | NFR-35, SDS `app_user.terms_version`, `terms_accepted_at` | No columns (`src/db/schema/auth.ts:22-46`), not in the plan | Add both columns and accept the version at sign-up | Mismatch |
| 9 | Password reset | FR-009 | Not enabled (your DEC-04). The frontend now hides its reset pages | Team decision: keep it post-MVP or add it | Mismatch |
| 10 | Auth table and column names | SDS Table 5.3, Figures 5.1–5.2 | `auth_session` (SDS `user_session`, with `last_activity_at`, `revoked_at`, `revoked_reason`); `auth_verification` (SDS `auth_token`); `auth_account.password` (SDS `password_hash`); `app_user` has `name`, `email_verified`, `image` (SDS has `profile.full_name`, `email_verified_at`) | Map names with Better Auth `modelName`/`fields`, or agree to change the SDS | Mismatch |
| 11 | Missing uniqueness on accounts | SDS `auth_account` UQ (`provider_id`, `account_id`) | `schema/auth.ts:93` has only the `user_id` index | Add the unique index | Minor |
| 12 | Last administrator | FR-113, BR-8 | Only self-suspension is blocked (`auth.routes.ts:45-46`); two admins suspending each other at once could leave none | Count active admins inside the transaction | Minor |
| 13 | Sign-up errors have no field names | FR-002 | `auth.config.ts:128-150` returns only the first message | Return the field with each error if possible | Minor |
| 14 | Messages outside the central file | NFR-45 | `auth.config.ts:29-41` has inline message text | Move to `src/constants/messages.ts` | Minor |
| 15 | Membership `interest` | FR-013, SDS `community_membership.interest` | No column | Add with profiles (post-MVP) | Minor |
| 16 | Question attachments | FR-025 (optional attachments), SDS `stored_file.post_id` | Phase 4 is built without attachments | Add to Phase 4 or 6, or note it as post-MVP | Minor |
| 17 | Removing a question leaves its answers and comments published | FR-039 | `src/modules/qa/questions/questions.service.ts:189-202` changes only the question row, so Phase 5 search would still return the children | Remove the children in the same transaction, or filter on the parent in search | Mismatch |
| 18 | Admin moderation of posts | FR-112, FR-114 | Admins can lock a thread (`questions.service.ts:209-231`) with no reason, notification or log, and cannot remove another user's post | Add with moderation (post-MVP), or note it in the plan | Mismatch |
| 19 | Locked threads still change | FR-026 covers new answers only | Votes (`answers/answers.service.ts:136-196`) and deleting one's own posts are allowed on a locked thread; edits are refused | Decide what "locked" means and apply it everywhere | Minor |
| 20 | Membership not checked on changes | FR-022, BR-2 | Edit and remove-vote work after leaving the community or once it is archived | Use the member check on those routes too, or confirm this is intended | Minor |
| 21 | Short emoji title gives a server error | FR-025 | Zod counts UTF-16 units but `ck_post_title_by_type` counts characters, and check violations (23514) are not mapped (`src/middleware/error.middleware.ts:28-35`) | Count characters in the schema and map 23514 to 400 | Minor |
| 22 | Thread is not paginated | SDS 3.2 | `questions/questions.repository.ts:325-379` returns every answer and comment | Page the answers if threads grow | Minor |
| 23 | Verified answers | FR-028, FR-117, SDS `post.verified_by`, `verified_at` | No columns or route | Add post-MVP | Minor |

**Q&A code that matches:** one vote of +1 or −1 per member, changeable and removable, with self-voting blocked in the service and by a database trigger (FR-029); closed and locked questions refuse new answers (FR-026); one accepted answer, set only by the asker, inside a transaction (FR-027, NFR-28); title 5–200 and body up to 20,000 (FR-025); edited posts are marked, deletion keeps the row, and sorting and the unanswered filter work (FR-030); posting needs membership (FR-022).

Q-6 is answered: the body is stored as sent, trimmed, so the client must render and sanitise it.

### Planned work compared with the final documents

| Planned item | Result |
| --- | --- |
| `answer_vote` values `-1`/`1`, change or remove, no self-voting | Matches FR-029 |
| `thread_state` `closed` and `locked` take no new answers | Matches FR-026 |
| Upload types PDF, DOCX, PPTX, TXT, PNG, JPEG, MP4, ≤ 25 MB, no ZIP | Matches FR-044 |
| `auth_account` | Exists; see rows 10 and 11 |
| Password hashing | **Conflicts:** no task sets Argon2 or bcrypt (row 2) |
| `terms_version`, `terms_accepted_at` | **Missing** from the plan (row 8) |

## 3. API questions

| Id | Question |
| --- | --- |
| Q-2 | What is the Render URL of the backend? |
| Q-3 | Only `CORS_ORIGIN` (one value) is trusted. How will Vercel preview URLs be allowed? |
| Q-7 | Can the search response say whether it ran semantic or keyword search, why, and the remaining quota? |
| Q-8 | Can auth errors carry stable codes (lockout, suspended) and the remaining lockout time? |
| C-6 | Can there be an endpoint for recent or unanswered questions across a user's courses? |

## 4. What already matches

- Better Auth with PostgreSQL sessions in an httpOnly cookie; `auth_account` holds the password hash.
- 30-minute session expiry, sign-out deletes the session, suspension revokes all sessions.
- 5 failed logins lock the account for 15 minutes; the failed-login message is generic.
- Registration allows only Student or Peer Mentor (at sign-up); passwords need at least 8 characters.
- Server-side role checks on the admin routes; refused attempts are logged.
- Communities: search by name or code with member counts, join and leave without duplicates, My Courses, posting guard for members, duplicate course codes rejected ignoring case (FR-018 to FR-022, FR-024).
- Limits: 25 MB files, 50 AI requests a day, 72-hour mentorship expiry.
- Private storage with 300-second signed URLs (NFR-18).
- Stateless handlers, pooled database connections and paginated lists (SDS 3.2).
