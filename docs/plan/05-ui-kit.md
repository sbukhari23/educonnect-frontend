## 5. Phase 2: UI kit

Source: `docs/design/tokens.css`, `tailwind.config.ts`, the screen PNGs. If the Figma MCP server is connected, the DS file `I7THiExtxZ5Jj0DUXdJEnF` may be read (never edited).

Every component: `components/ui/<Name>.tsx`, a demo on `/dev/components` (404 in production), a test for render, keyboard and axe. Radix for complex behaviour, `class-variance-authority` for variants, `tailwind-merge` for classes. Targets ≥ 44 px; states default, hover, focus-visible, active, disabled, loading, error; light and dark.

Notes:
- **Textarea** shows a live character counter tied to `lib/limits.ts` (title 5–200, body ≤ 20,000).
- **Vote control**: upvote and downvote buttons around the score; pressed state shows the current vote; pressing it again removes the vote; pressing the other switches it; disabled with a reason on own answers; each button has an accessible name and the score is announced.
- **Markdown editor + renderer**: plain textarea with a small toolbar (bold, italic, code, list, link) and a Preview tab; render with a Markdown library and sanitise (no raw HTML). Agree storage format with the backend (plain Markdown text) — Q-6.
- **File dropzone**: keyboard operable; shows accepted types and 25 MB; validates before upload.
- **Status chip**: icon + text, never colour only. **AI label**: "AI-ranked" / "Keyword results" badges for search mode.

P2.8: review `/dev/components` at 360 and 1440, light and dark, axe; log and fix issues before `[x]`.
