# Backend plan and progress (frontend view)

Source: [implementation_plan.md](https://github.com/Hassan-Shahid123/educonnect-backend/blob/073679c/docs/implementation_plan.md) and [progress.md](https://github.com/Hassan-Shahid123/educonnect-backend/blob/073679c/docs/progress.md) at `073679c`.

| Phase | Scope | State | Unblocks |
| --- | --- | --- | --- |
| 1 | Foundation, storage adapter | Done | |
| 2 | Better Auth, roles, lockout, suspension | Done | P5.2 |
| 3 | Course communities and membership | Done | P6.3 |
| 4 | Questions, answers, comments, votes, accept | Not started | P7.4 |
| 5 | Semantic search, keyword fallback, daily quota | Not started | P8.6 |
| 6 | Two-step resource upload, signed URLs | Not started | P8.5 |

Order: 4 and 6 need 3; 5 needs 4 and also indexes resources. MVP content publishes at once (no moderation). Email verification and password reset are post-MVP.
