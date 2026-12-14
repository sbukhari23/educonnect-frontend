## 8. MVP features (P5 to P8)

### 8.1 Recipe for every Build task
1. Read the screen rows (`SCREENS.md`, `UI_Specification.md`) and PNGs; build only the MVP parts in the task note below; anything else is hidden by flags, not drawn disabled.
2. List states at the top of the PR description.
3. Confirm the route group in CONTRACT.md (DRAFT is fine for Build); MSW handlers exist.
4. Code in `features/<area>/` (`components/`, `hooks/`, `api.ts`, `schemas.ts`); route files stay thin.
5. Tests: schemas and hooks (unit), each state (component + axe), main action (Playwright, mocks).
6. Check 360 and 1440, keyboard only, dark mode.
7. Self-review: FR ids · all states · tokens only · labels, focus, 44 px, Esc · no overflow at 360 · copy rules · errors say what happened and what to do · no console errors.

### 8.2 Recipe for every Wire task
1. Check the backend phase is done (ask the user or read only that phase's section of the backend progress checklist in `../educonnect-backend/docs/`). If not, mark `[!] waiting B-Pn` and pick the next unblocked task.
2. Re-sync the route group (3.4); fix types, schemas and mocks.
3. Run the backend locally (Hassan's README), set `BACKEND_ORIGIN`, run `pnpm e2e:live` for the area. Fix frontend issues; report backend issues to the user as a short list for Hassan (do not work around a backend bug silently).
4. Update CONTEXT.md backend status line.

### 8.3 Task notes (MVP only)

| Task | Build exactly this |
| --- | --- |
| P5.1 | S-01 landing (no sign-up CTA claims about features outside the MVP). S-02 register: name, email, password + strength meter, role Student / Peer Mentor, Terms checkbox; on success the user is signed in and goes to `/c` (choose courses). No affiliation, no email step. S-05 login: generic error with focus; lockout message from the error code. S-06 forgot (always shows the same confirmation) and reset (new password twice, success → login). S-07 suspended. S-08 Terms, Privacy, Guidelines as static pages. |
| P6.1 | S-17 search by name or code, member counts, Join/Open, archived communities not listed. S-18 header with Join/Leave (confirm), member-only Ask and Upload buttons (non-members see "Join to post"), tabs Questions and Resources only. S-14 Home (MVP): greeting, global search, My Courses cards with links, empty state pointing to `/c` (C-6). |
| P6.2 | Admin list of communities with status, create/edit form (code, name, description), archive with confirm; duplicate code error on the field. |
| P7.1 | List with sort Recent / Top voted, Unanswered filter, answer count, accepted marker, edited badge, empty state. |
| P7.2 | Title and body with counters and limits, Markdown preview, autosave draft per course, guidelines link; publishes immediately. No tags, attachments or similar-question panel. |
| P7.3 | Question, answers (sorted accepted first, then score), comments on question and answers, vote up/down with change and remove (not own), accept/change accepted (question author only), edit (edited badge) and delete (confirm) own posts, "not accepting answers" state, answer box autosave. No verify badge, summary or report. |
| P8.1 | Resource list per course with type filter, file icon, size, uploader, date; empty state with Upload for members. |
| P8.2 | Step 1 title, description (optional) → creates the resource; step 2 file pick → upload with progress and cancel; on failure "Retry" keeps step 1 data; success → detail page. Accepted types and 25 MB from `lib/limits.ts`. |
| P8.3 | Preview inline for PDF, images and MP4 via signed URL; other types show a download button; edit metadata and delete (confirm) for the owner; refresh the signed URL when expired. |
| P8.4 | Global and per-course search, type filter (Questions, Answers, Resources), results link to their thread or resource; banner when results are keyword-based ("AI search unavailable" or "Daily AI search limit reached, showing keyword results") — needs the backend to say which mode was used (Q-7); S-16 empty state suggests asking a question in a course. |
