## 11. Git workflow

- Branch per task: `feat/p7-3-thread`, `chore/…`, `fix/…`. Conventional commits.
- Claude Code commits on the task branch; the user pushes and merges after review (the backend repo requires approval even for commits; the frontend allows local commits so work is not lost).
- PR into `main` with CI green and screenshots at 360 and 1440. Hassan reviews CONTRACT.md changes; Muneeb reviews UI.
- Commits and pushes use only the repo owner's name and email; no Claude co-author trailers or "Generated with Claude" lines (also set by `"includeCoAuthoredBy": false` in `.claude/settings.json`).
- Never commit `.env*` (except `.env.example`), build output, or `CLAUDE.local.md`.
