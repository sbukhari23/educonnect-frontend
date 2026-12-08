## 9. Phase 7: Quality

**P7.1 E2E** for flows F1–F10 (`docs/design/FLOWS.md`), happy path plus the listed branches, on mobile and desktop projects, against mocks in CI and against the backend before release.

**P7.2 Accessibility**: axe in every e2e page; keyboard-only pass of each flow; screen reader spot check (NVDA + Firefox) of login, ask question, thread, moderation queue; record results in `docs/quality/a11y.md`. Target WCAG 2.1 AA.

**P7.3 Performance**: Lighthouse (mobile) on Home, Thread, Search: Performance ≥ 85, Accessibility ≥ 95. First-load JS per route under 200 KB gzip where possible; lazy-load Jitsi, the editor and PDF preview. Record in `docs/quality/performance.md`, matched to the SRS performance NFRs.

**P7.4 Responsive**: every route at 360, 768, 1440; no horizontal scroll at 360.

**P7.5 Security**: no `dangerouslySetInnerHTML` except sanitised (DOMPurify) rich text; CSP and security headers in `next.config`; tokens never in localStorage; external links `rel="noopener"`; file type checks client and server side.

**P7.6 Trace**: `docs/quality/trace.md`: FR id → screen → component/test file. Any FR without a test is listed as a gap.

Do not run or claim user testing; NFR-23 stays a future target.
