## 3. Phase 1: Scaffold and tooling

**P1.1** `pnpm create next-app@latest .` with: TypeScript yes, ESLint yes, App Router yes, `src/` no, Turbopack default, import alias `@/*`, **Tailwind no** (added in P1.2 as v3). Record the Next.js, React and Node versions in DECISIONS.md. Add `"engines"` and `.nvmrc` with the Node LTS used.

**P1.2** `pnpm add -D tailwindcss@3 postcss autoprefixer`. Copy `docs/design/tailwind.config.ts` to the root and `docs/design/tokens.css` to `app/tokens.css`. Fix the `content` globs to include `features/**` and `app/**`. Import `tokens.css` first in `app/globals.css`, then the three `@tailwind` directives. Load Inter and JetBrains Mono with `next/font` and map them to `--font-sans` and `--font-mono`. Dark mode is the `.dark` class (toggle comes later in S-13).

**P1.3** ESLint: next + `@typescript-eslint/strict` + `jsx-a11y` + `import/order`; Prettier with `prettier-plugin-tailwindcss`. Add a lint rule or test that fails on arbitrary Tailwind values (`-\[`) in `app/`, `components/`, `features/`. `tsconfig`: `strict`, `noUncheckedIndexedAccess`. Scripts: `dev, build, start, typecheck, lint, format, test, e2e`.

**P1.4** Vitest + jsdom + `@testing-library/react` + `@testing-library/user-event` + `vitest-axe`. One smoke test.

**P1.5** Playwright (Chromium, Firefox, WebKit; projects for 360×800 mobile and 1440×900 desktop) + `@axe-core/playwright`. One smoke e2e that loads `/`.

**P1.6** `lib/env.ts` validates env with Zod: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SOCKET_URL`, `NEXT_PUBLIC_JITSI_DOMAIN`, `NEXT_PUBLIC_API_MOCK`. Add `.env.example` (committed) with dummy values.

**P1.7** `.github/workflows/ci.yml`: on PR and push to main → install (pnpm cache) → typecheck → lint → test → build. E2E runs on PRs to main only.

**P1.8** Human step: connect the repo to Vercel, set env vars per environment, protect `main` (PR + CI required). Claude Code writes the steps into `docs/DEPLOY.md` and marks P1.8 `[!] needs repo owner` until done.

Done when: `pnpm build` passes in CI and the Vercel preview shows the default page with Inter loaded and a token colour applied.
