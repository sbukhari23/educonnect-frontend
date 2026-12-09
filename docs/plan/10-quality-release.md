## 10. MVP quality and release (PQ)

**PQ.1** Playwright live run of the backend plan's smoke flow (register → log in → reset → log out; admin creates course → student joins; ask, answer, comment, vote, accept; upload, retry, preview, download; semantic search and keyword fallback), on mobile and desktop.
**PQ.2** axe on every page in e2e; keyboard-only pass of each flow; NVDA + Firefox spot check of login, ask, thread, upload; results in `docs/quality/a11y.md` (WCAG 2.1 AA target).
**PQ.3** Lighthouse mobile on Home, Thread, Search: Performance ≥ 85, Accessibility ≥ 95; first-load JS ≤ 200 KB gzip per route where possible; lazy-load the Markdown preview and media preview. Results in `docs/quality/performance.md`.
**PQ.4** Every MVP route at 360, 768, 1440: no horizontal scroll at 360.
**PQ.5** No auth data in JS storage; sanitised Markdown; CSP and headers; external links `noopener`; file checks client-side (backend checks again); no secrets in the client bundle (`NEXT_PUBLIC_` review).
**PQ.6** `docs/quality/trace.md`: MVP FR id → screen → component/test. Gaps listed.
**PQ.7** Human-approved production deploy: Vercel (frontend) with `BACKEND_ORIGIN` pointing at Render; backend `trustedOrigins` includes the production URL; smoke test; tag `v0.1.0-mvp`; evidence (screenshots, CI links, test counts, Lighthouse, a11y) in `docs/evidence/`. Real results only. No user testing is run or claimed.
