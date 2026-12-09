## 4. Phase 1: Scaffold and tooling

**P1.1** `pnpm create next-app@latest .` → TypeScript, ESLint, App Router, no `src/`, alias `@/*`, **no Tailwind** (added as v3 next). `.nvmrc` 22, `engines.node >=22`. Record Next.js and React versions in DECISIONS.md.

**P1.2** `pnpm add -D tailwindcss@3 postcss autoprefixer`; copy `docs/design/tailwind.config.ts` to the root and `docs/design/tokens.css` to `app/tokens.css`; add `features/**` and `app/**` to `content`; import tokens first in `globals.css`; load Inter and JetBrains Mono with `next/font`; dark mode via `.dark`.

**P1.3** ESLint (next, typescript strict, jsx-a11y, import order), Prettier + Tailwind plugin, `strict` + `noUncheckedIndexedAccess`, scripts `dev build start typecheck lint format test e2e e2e:live check` (`check` = typecheck + lint + format check + test, like the backend's `npm run check`). A test fails on arbitrary Tailwind values in `app/ components/ features/`.

**P1.4** Vitest + jsdom + Testing Library + user-event + vitest-axe; one smoke test.

**P1.5** Playwright: projects `mobile-360` and `desktop-1440` against mocks; a `live` project (`pnpm e2e:live`) against a locally running backend; `@axe-core/playwright`.

**P1.6** `lib/env.ts` (Zod): server `BACKEND_ORIGIN`; public `NEXT_PUBLIC_API_MOCK`, `NEXT_PUBLIC_APP_URL`. `next.config`: rewrite `/api/:path*` to `${BACKEND_ORIGIN}/api/:path*` (skipped when mocks are on), security headers (CSP, frame-ancestors, referrer, permissions). `.env.example` committed.

**P1.7** CI on PR and main: install (pnpm cache) → `check` → build → e2e (mocks). Live e2e is local-only until a shared backend preview exists.

**P1.8** Human: Vercel project, env vars per environment, branch protection. Claude writes `docs/DEPLOY.md` and marks `[!] needs repo owner` until done.

Done when CI is green and the preview deploy shows a token-styled page.
