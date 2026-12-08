## 5. Screen inventory

The platform needs 48 screens; each is designed at mobile (360) and desktop (1440), and tablet only where the layout changes. Screen IDs (`S-xx`) become Figma frame names and the SRS §3.1 figure numbers.

| ID | Screen | Key contents and components | Traces to |
| --- | --- | --- | --- |
| **Public** |  |  |  |
| S-01 | Landing | Value proposition, how it works, CTA Register / Log in | — |
| S-02 | Register | Name, email, password + strength meter, role (Student / Peer Mentor), Terms checkbox, affiliation step `TBD-1` | FR-001, FR-002, FR-004 |
| S-03 | Check your email | Address shown, resend with cooldown, change email | FR-003 |
| S-04 | Email verified / link expired | Success → continue; expired → resend | FR-003 |
| S-05 | Log in | Email, password, show/hide, generic error, lockout timer (5 tries, 15 min) | FR-005, FR-006 |
| S-06 | Forgot password / Reset password | Email request; new password + confirm | FR-009 |
| S-07 | Account suspended | Reason, contact/appeal info | FR-007 |
| S-08 | Terms, Privacy, Community guidelines | Readable long-form layout | FR-106, NFR-35/36 |
| **Onboarding and profile** |  |  |  |
| S-09 | Onboarding 1–3 | Course picker (search by code), profile basics, suggestions; stepper + Skip | FR-013, FR-015 |
| S-10 | My profile (view) | Avatar, bio, courses, points, level, badges, contribution history | FR-012, FR-088 |
| S-11 | Edit profile + field visibility | Per-field visibility toggle, avatar upload + crop | FR-012, FR-016 |
| S-12 | Public user profile | Only visible fields; Message, Block, Report | FR-016, FR-102, FR-103 |
| S-13 | Settings | Account, password, notifications by type/group, DM privacy, presence, delete account | FR-017, FR-080, FR-083, FR-085 |
| **Home and search** |  |  |  |
| S-14 | Home | Search hero, My Courses, unanswered in my courses, upcoming sessions, suggested mentors/groups | FR-020, FR-032 |
| S-15 | Search results | Filters (course, type), ranked list, "Summarise results" AI block with source links, keyword-fallback banner | FR-032, FR-034, FR-039, FR-040 |
| S-16 | No-results / suggestions | Peers, mentors, groups to ask | FR-036 |
| **Communities** |  |  |  |
| S-17 | Browse communities | Search by name/code, cards with description + member count, Join | FR-018, FR-019 |
| S-18 | Community home | Header (code, name, Join/Leave), tabs Q&A / Resources / Groups / Mentors, primary CTA Ask | FR-021, FR-022 |
| S-19 | Request a community | Course code, name, reason | FR-023 |
| **Q&A** |  |  |  |
| S-20 | Question list | Sort (recent, votes), filter Unanswered, status chips | FR-030 |
| S-21 | Ask question | Title, rich description, attachments, AI tags (editable), similar-threads side panel, guidelines link | FR-025, FR-033, FR-038 |
| S-22 | Question thread | Question, answers (votes, accepted, verified badge), comments, AI thread summary, edit/delete, report | FR-026–FR-030, FR-034 |
| S-23 | Held-for-review state | Status banner on own post + explanation | FR-031 |
| **Resources** |  |  |  |
| S-24 | Resource library | Collections by topic, filters (type, topic), grid/list toggle | FR-048, FR-049 |
| S-25 | Upload resource | Dropzone with limits stated, metadata, progress, retry, similar-file warning dialog | FR-043–FR-047 |
| S-26 | Resource detail / preview | Inline preview (PDF/image), download, edit metadata, delete | FR-050, FR-051 |
| **Study groups and sessions** |  |  |  |
| S-27 | Groups list (course + mine) | Search, join / request to join, member count, join type | FR-055 |
| S-28 | Create group | Name (unique check), description, join type, member limit | FR-053, FR-054 |
| S-29 | Group home | Tabs: Chat, Goals and tasks, Sessions, Members | FR-056, FR-060 |
| S-30 | Goals and tasks | Goal cards with due date + progress, task board/list, AI-extracted label | FR-057–FR-059 |
| S-31 | Members and roles | Invite, remove, assign role, pending requests | FR-054–FR-056 |
| S-32 | Schedule / edit session | Title, date, start, duration (no past start), invite response | FR-061, FR-062 |
| S-33 | Session room | Embedded Jitsi, chat panel, goal input, connection quality, audio-only / chat-only toggles | FR-063, FR-064 |
| S-34 | Session end | Check-in (3 options, optional), AI chat summary, attendance history link | FR-064–FR-066 |
| **Mentorship** |  |  |  |
| S-35 | Find mentors | Filters (course, topic, availability), ranked cards | FR-068 |
| S-36 | Mentor profile | Expertise, availability grid, reputation, rating + reviews, Request CTA | FR-069, FR-093 |
| S-37 | Request mentorship (sheet) | Course/topic, message, duplicate-pending guard | FR-070 |
| S-38 | My mentorships | Pending / Accepted / Declined / Expired tabs, rate after accept, alternatives | FR-072–FR-075 |
| S-39 | Mentor hub | Incoming requests, availability editor (slot validation), expertise, verification status / request | FR-014, FR-067, FR-071, FR-076 |
| **Communication** |  |  |  |
| S-40 | Messages | Conversation list (DMs, course channels, groups), thread, presence, unread, disconnected + resend | FR-077–FR-083 |
| S-41 | Notifications | List grouped by day, mark read, filter by type, deep links | FR-084, FR-086 |
| **Reputation and safety** |  |  |  |
| S-42 | Reputation and privileges | Level progress, unlocked/locked privileges with requirement text | FR-087–FR-089 |
| S-43 | Report / Block / Appeal dialogs | Reason picker, confirmation, appeal form on removed content | FR-101–FR-103 |
| **Admin** |  |  |  |
| S-44 | Admin dashboard | Queue counts, pending verifications, community requests, recent actions | — |
| S-45 | Moderation queue + item review | Table with AI flag reason, content preview, Approve / Remove (reason) / Dismiss, appeals tab | FR-097–FR-101, FR-104 |
| S-46 | Mentor verification queue | Credentials preview, Approve / Reject (reason) / Request info | FR-110, FR-111 |
| S-47 | Users and communities | User search, suspend (reason) / reactivate, change role; community create/edit/archive | FR-024, FR-107–FR-109, FR-113 |
| S-48 | Point rules + Audit log | Rules/thresholds editor; log table filtered by date, user, action | FR-094, FR-114 |
