## 4. Phase 2: UI kit (design system in code)

Source: `docs/design/tokens.css`, `tailwind.config.ts`, and the components visible in the screen PNGs. If the Figma MCP server is connected, `get_design_context`/`get_screenshot` on the DS file `I7THiExtxZ5Jj0DUXdJEnF` may be used read-only for exact specs; never edit Figma.

Rules for every component:
- File `components/ui/<Name>.tsx`, a story-like demo block in `app/dev/components/page.tsx` (route returns `notFound()` in production), and `<Name>.test.tsx` covering render, keyboard use and `axe` with no violations.
- Build on Radix primitives where behaviour is complex (Dialog, Popover, DropdownMenu, Tabs, Switch, Checkbox, RadioGroup, Select, Toast). Style with tokens only.
- Variants with `class-variance-authority`; merge classes with `tailwind-merge`.
- Sizes: interactive targets ≥ 44 px. States: default, hover, focus-visible, active, disabled, loading where relevant, error where relevant.
- Light and dark both checked.

P2.2–P2.7 list the components. Names follow the Figma layer names (`Button/primary`, `Text field`, `Password field`, `Inline alert`, `File dropzone`, `Confirm dialog`, `Top bar`, `Bottom tab bar`, `Resource card`, `Progress bar`, `Breadcrumbs`). Notes:
- **AI label**: a small badge "AI-generated" plus a "Report" link slot; used by every AI output.
- **Status chip**: icon + text (never colour only) for pending, held, published, removed, expired, accepted, verified.
- **Vote control**: upvote only, shows count, disabled with a reason tooltip on own posts.
- **Rich-text editor**: minimal (bold, italic, code, list, link) using a light library (e.g. Tiptap starter kit); output sanitised Markdown or HTML (decide in DECISIONS).
- **File dropzone**: shows accepted types and 25 MB limit, keyboard operable, emits validated files.

**P2.8** review: open `/dev/components` at 360 px and 1440 px, light and dark; run axe; log failures in ISSUES.md and fix before `[x]`.
