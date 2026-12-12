## 6. Phase 3: Shells and routing

**P3.1 Routes** (MVP rows are built now; the rest are created only in P9):

| Group | MVP routes | Screens |
| --- | --- | --- |
| `(public)` | `/` `/register` `/login` `/forgot-password` `/reset-password` `/suspended` `/legal/[doc]` | S-01, S-02, S-05, S-07, S-08 (S-06 post-MVP) |
| `(workspace)` | `/home` `/search` `/c` `/c/[code]` `/c/[code]/ask` `/c/[code]/q/[id]` `/c/[code]/resources` `/c/[code]/resources/upload` `/c/[code]/resources/[id]` | S-14 to S-18, S-20 to S-22, S-24 to S-26 |
| `(admin)` | `/admin/communities` | S-47 (communities tab) |
| post-MVP | `/register/check-email` `/verify/[token]` `/onboarding/[step]` `/me` `/u/[id]` `/settings` `/c/request` `/groups/**` `/mentors/**` `/mentorships` `/mentor-hub` `/messages/**` `/notifications` `/reputation` `/admin/**` | others |

`lib/features.ts` exports flags (`verification`, `profiles`, `groups`, `mentorship`, `messaging`, `notifications`, `reputation`, `moderation`, `aiSummaries`, `communityRequests`), all `false` for the MVP. Navigation, buttons and tabs read these flags.

**P3.2 Public shell**: logo, Log in / Register, footer links to legal pages.
**P3.3 Workspace shell**: top bar (logo, global search, avatar menu with name, role and Log out); sidebar on desktop: Home, My Courses (expandable), Browse courses, Admin (admins only); bottom tabs on mobile: Home, Courses, Search, Menu. Skip link. Bell, Groups, Mentors and Messages are hidden until their flags turn on.
**P3.4 Admin shell**: distinct "Administrator" header and navigation, link back to the workspace.
**P3.5 Guards**: see 3.2. Admin routes check the role server-side and render 403 otherwise. Suspended → `/suspended`.
**P3.6** `loading.tsx` skeletons, `error.tsx` with retry, `not-found.tsx`, offline banner, and a "Starting the server, this can take up to a minute" state when `/api/v1/health` is slow on first load.
