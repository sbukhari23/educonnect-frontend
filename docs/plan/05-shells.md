## 5. Phase 3: App shells and routing

**P3.1 Route map** (URLs mirror the hierarchy; max depth 3; breadcrumbs from depth 2):

| Route group | Routes | Screens |
| --- | --- | --- |
| `(public)` | `/` `/register` `/register/check-email` `/verify/[token]` `/login` `/forgot-password` `/reset-password/[token]` `/suspended` `/legal/[terms|privacy|guidelines]` | S-01 to S-08 |
| `(workspace)` | `/onboarding/[step]` `/home` `/search` `/me` `/me/edit` `/u/[id]` `/settings` | S-09 to S-16 |
| | `/c` `/c/request` `/c/[code]` `/c/[code]/ask` `/c/[code]/q/[id]` `/c/[code]/resources` `/c/[code]/resources/upload` `/c/[code]/resources/[id]` | S-17 to S-26 |
| | `/groups` `/groups/new` `/groups/[id]` `/groups/[id]/goals` `/groups/[id]/members` `/groups/[id]/sessions/new` `/groups/[id]/sessions/[sid]` `/groups/[id]/sessions/[sid]/end` | S-27 to S-34 |
| | `/mentors` `/mentors/[id]` `/mentorships` `/mentor-hub` `/messages` `/messages/[cid]` `/notifications` `/reputation` | S-35 to S-42 |
| `(admin)` | `/admin` `/admin/moderation` `/admin/verification` `/admin/users` `/admin/communities` `/admin/rules` `/admin/audit` | S-44 to S-48 |

S-37 (request mentorship) and S-43 (report/block/appeal) are sheets/dialogs, not routes. Use parallel or intercepting routes only if needed; plain client-side dialogs are fine.

**P3.2 Public shell**: header (logo, Log in / Register), footer links (Terms, Privacy, Guidelines). No main navigation.

**P3.3 Workspace shell**: top bar (logo, global search, notification bell with unread count, avatar menu → Profile, Settings, Log out); desktop sidebar (Home, My Courses expandable, Study Groups, Mentors or Mentor hub by role, Messages, Notifications); mobile bottom tabs (Home, Courses, Groups, Mentors, Messages) with badges. Skip link to main content.

**P3.4 Admin shell**: visibly different header ("Administrator"), own navigation, link back to the workspace.

**P3.5 Guards**: middleware redirects unauthenticated users from `(workspace)` and `(admin)` to `/login?next=`. Role gate hides navigation and shows 403 for wrong roles, but the server still enforces access. Suspended → `/suspended`. Inactivity: warn at 28 min, log out at 30 min (NFR). Onboarding not finished → `/onboarding/1`.

**P3.6** `loading.tsx` skeletons per shell, `error.tsx` with retry, `not-found.tsx`.

Done when: every route in the table renders a placeholder with the right shell, title and breadcrumbs, and e2e checks redirect rules.
