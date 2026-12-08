## 11. Git workflow

- Branch per task group: `feat/p5-9-ask-question`, `chore/…`, `fix/…`. Conventional commits.
- PR into `main` with CI green; the backend developer reviews contract changes, the frontend developer reviews UI.
- Small PRs (one tracker task or a few related ones). Screenshots at 360 and 1440 in the PR description.
- Never commit `.env*` (except `.env.example`), build output, or `CLAUDE.local.md`.
