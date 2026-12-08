# DECISIONS
- 2026-12-08 · Tailwind v3, reusing docs/design/tailwind.config.ts and tokens.css as-is · handoff was built for v3; avoids re-mapping tokens
- 2026-12-08 · Frontend develops against MSW mocks behind NEXT_PUBLIC_API_MOCK until the backend routes exist · backend is built in parallel
- 2026-12-08 · SRS wins over screen images. Known mismatches: S-22 shows a downvote → build upvotes only (FR-029); S-25 → accept PDF, DOCX, PPTX, TXT, ZIP, JPG, PNG, MP4 up to 25 MB, topic and alt text optional unless an image (FR-043); S-37 → course OR topic (FR-070); S-02 → no university affiliation step (FR-004 deferred); S-42 → thresholds come from the API (FR-089) · SRS v1.0
- 2026-12-08 · Yellow TBD notes in screen images are design notes, not UI · user decision
- 2026-12-08 · Limits: title 5–200, body ≤ 20,000, message ≤ 2,000, bio ≤ 1,000 chars; 5 failed logins → 15-min lock; 30-min inactivity timeout; mentorship request expires after 72 h; 50 AI requests per user per day · SRS/SDS
- 2026-12-08 · If the AI service is down: posts stay hidden (pending), search falls back to keyword with a banner (FR-040); a chat message is delivered, then withdrawn if flagged · SRS/SDS
- 2026-12-08 · SRS and SDS added as Markdown reference copies in docs/specs (figures in docs/specs/media, screen figures link to docs/design/screens) · quick grep access for sessions; Word files stay official
## Open
- Q-1 · Where the auth token lives. Default until Hassan answers: access token in memory, refresh token in an httpOnly Secure SameSite=None cookie set by the API; 401 → one silent refresh → else log out
- Q-2 · API base URL per environment and CORS origins (Vercel preview + prod)
- Q-3 · Who owns docs/api/CONTRACT.md; default: frontend drafts, Hassan confirms each route group
