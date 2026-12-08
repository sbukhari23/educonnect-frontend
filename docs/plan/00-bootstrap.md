## 0. Phase 0: Bootstrap docs and context system

Goal: create the files that give every future session fast, cheap context. Do these steps in order.

**P0.1 Design inputs (done).** These are already in the repo, copied from the team's Figma handoff. Everyone works from these repo copies, never from a personal folder:

| File | Contents |
| --- | --- |
| `docs/design/tokens.css` | Design tokens (CSS variables, light and dark) |
| `docs/design/tailwind.config.ts` | Tailwind v3 theme built on the tokens |
| `docs/design/UI_Specification.md` | Per-screen objects, actions, responses, FR ids |
| `docs/design/screens/` | 96 PNGs: `S-xx_Name_Mobile|Desktop_State.png` |
| `docs/design/SCREENS.md` | Screen inventory S-01 to S-48 with FR traces |
| `docs/design/FLOWS.md` | User flows F1 to F10 |
| `docs/design/A11Y_CONTENT.md` | Accessibility and copy rules |

If a design file changes in Figma, re-export it into `docs/design/` in a PR and log it in DECISIONS.md.

**P0.2 Split this plan.** Run once from the repo root:

```bash
node -e "const fs=require('fs');const t=fs.readFileSync('docs/FRONTEND_PLAN.md','utf8');const parts=t.split(/<!-- split: (.+?) -->\n/);for(let i=1;i<parts.length;i+=2){fs.mkdirSync(require('path').dirname(parts[i]),{recursive:true});fs.writeFileSync(parts[i],parts[i+1].trim()+'\n');}console.log((parts.length-1)/2,'files');"
```

Expect 12 files in `docs/plan/`.

**P0.3 Create `CLAUDE.md`** at the repo root with exactly the template in section 1.1. Keep it under 100 lines, because Claude Code loads it in every session.

**P0.4 Create `CONTEXT.md`** at the repo root from template 1.2.

**P0.5 Create `docs/TRACKER.md`** from template 1.3 (the full task list).

**P0.6 Create `docs/DECISIONS.md`, `docs/LOG.md`, `docs/ISSUES.md`** from templates 1.4, 1.5 and 1.6. Seed DECISIONS.md with the rows in 1.4.

**P0.7 Create `.claude/settings.json`** from template 1.7 (blocks reads of build output and lockfiles).

**P0.8 Create `.gitignore`** with: `node_modules/ .next/ out/ coverage/ playwright-report/ test-results/ .env*.local .env CLAUDE.local.md .claude/settings.local.json *.tsbuildinfo .vercel`

**P0.9 Commit** on a branch `chore/bootstrap`: "docs: add plan, context and tracking files". Mark P0.x `[x]`, add a LOG line, stop.
