## 4. Critical user flows

Ten flows map to the ten use cases (UC-01–UC-10); each gets a Figma flow page with happy path, every branch below, and a clickable prototype. Flow F1 is the measured NFR-23 task, so it is designed to finish in under 3 minutes for a new user.

| # | Flow (UC) | Happy path (screens) | Branches that need their own frames | Target |
| --- | --- | --- | --- | --- |
| F1 | Register → verify → onboard → join community (UC-01, UC-02) | Register → Check email → Verified → Onboarding 1 (courses) → 2 (profile basics) → 3 (suggested communities + mentors) → Community | Email taken, weak password, link expired + resend, skip onboarding, community missing → request it (FR-023) | ≤ 5 min, ≥ 80% unaided (NFR-23) |
| F2 | Search for an answer (UC-03) | Top-bar search → Results (filter by course/type) → Thread | No results → suggested peers/mentors/groups (FR-036); AI down → keyword banner (FR-040); daily AI limit reached (BR-10) | Results ≤ 3 s (NFR-3) |
| F3 | Ask a question (UC-03) | Community → Ask → similar threads panel → Post → Thread (Published or Held) | Guidelines first-time modal (FR-106); held for review chip; graded-work request redirected (FR-037) | ≤ 4 steps |
| F4 | Answer, vote, accept, verify | Thread → Answer composer → Vote / Accept (author) / Verify (mentor) | Own-post vote blocked with reason; locked thread | 1 click per action |
| F5 | Upload a resource (UC-04) | Resources → Upload → metadata → progress → Published / Held | Wrong type/too big; failed upload → retry keeps metadata (FR-045); similar-file warning (FR-047) | 25 MB in ≤ 60 s (NFR-7) |
| F6 | Create/join study group (UC-05) | Groups → Create (name, join type, limit) → Group home | Name taken in course; approval-required → request pending | — |
| F7 | Run a study session (UC-05) | Schedule → Invite response → Join room → Set goal → Call + chat → Check-in → AI summary | Past start time rejected; weak network → audio-only / chat-only (FR-063); camera/mic permission denied | Join ≤ 2 clicks from reminder |
| F8 | Request a mentor (UC-06) | Mentors → filter → Profile → Request (topic + message) → Pending → Accepted → DM opens → Rate | Duplicate pending blocked; declined/expired (72 h) → alternatives (FR-074) | — |
| F9 | Mentor handles requests (UC-06) | Mentor hub → Request card → Accept / Decline | Not yet verified → verification CTA, hidden from search (BR-6) | — |
| F10 | Moderate an item (UC-09, UC-10) | Queue → Item with AI reason → Approve / Remove (reason required) / Dismiss → next item | Appeal review; suspend user (not self, not last admin, BR-8) | Keyboard-only triage |

**State coverage rule:** every screen in these flows is drawn in 5 states — default, loading (skeleton), empty, error, and success/confirmation — plus the content statuses the SDS defines (`pending_screening`, `published`, `held`, `removed`).
