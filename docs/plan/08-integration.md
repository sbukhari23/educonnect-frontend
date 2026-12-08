## 8. Phase 6: Backend integration

1. With Hassan, walk CONTRACT.md one route group at a time; mark CONFIRMED or change it (log each change in DECISIONS.md).
2. Resolve Q-1 (token storage) and Q-2 (URLs, CORS) before P6.2. Cross-site cookies need `SameSite=None; Secure` and `credentials: 'include'`.
3. Replace the global mock flag with per-area flags (`NEXT_PUBLIC_MOCK_AREAS=qa,resources`) so areas switch one by one.
4. For each area: run its e2e against the real API on a preview deployment; fix mismatches in the client, not by loosening types.
5. Free-tier hosting sleeps after idle minutes: show a "waking the server" message if the first request takes > 5 s.
