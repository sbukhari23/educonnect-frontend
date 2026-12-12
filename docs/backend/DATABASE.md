# Backend database (frontend view)

Source: [database.md](https://github.com/Hassan-Shahid123/educonnect-backend/blob/073679c/docs/database.md) at `073679c`. Differences from SDS Table 5.3 are in `docs/BACKEND_SYNC_REPORT.md`.

- Built: `app_user`, `auth_session`, `auth_account`, `auth_verification`, `community`, `community_membership`.
- IDs are UUIDs; times are UTC. Records are archived or soft-deleted, not removed.
- User: `role` `student`\|`peer_mentor`\|`admin`; `status` `active`\|`suspended`.
- Community: `status` `active`\|`archived`; code unique ignoring case. Leaving keeps the user's posts.
- Planned `post` (questions, answers, comments, resources): `status` `awaiting_file`\|`published`\|`removed`; `thread_state` `open`\|`closed`\|`locked`; one accepted answer per question.
- Planned `answer_vote`: one per user and answer, `-1` or `1`. Planned `stored_file`: ≤25 MB, listed types only.
