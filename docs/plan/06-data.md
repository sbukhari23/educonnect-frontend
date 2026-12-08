## 6. Phase 4: Data layer

**P4.1 `docs/api/CONTRACT.md`**: one section per SDS route group (Authentication, User Profiles, Communities and Q&A, Resources, Study Groups and Sessions, Mentorship, Search and AI, Messaging and Notifications, Reputation, Moderation and Administration). For each endpoint: method, path, auth, request, response, errors. Mark every endpoint `DRAFT` until Hassan confirms; then `CONFIRMED <date>`. Socket events listed separately (message new/withdrawn, notification new, presence, session state). Do not guess field names silently: follow the SDS data dictionary (Table 5.3) names, camel-cased.

**P4.2 `lib/api/client.ts`**: fetch wrapper with base URL from env, JSON, bearer token, 30 s timeout, typed `ApiError { status, code, message, fieldErrors? }`, one retry for idempotent GETs on network errors. `lib/api/types.ts` holds DTO types; Zod schemas parse responses in development.

**P4.3 Auth session** per Q-1 default: `AuthProvider` keeps the access token in memory; on 401 call refresh once, then retry; on failure clear the session and go to `/login`. Log out calls the API and clears query cache.

**P4.4** `QueryClientProvider` with sensible `staleTime`; query keys in `lib/api/keys.ts`; optimistic updates only for votes, task ticks, mark-read.

**P4.5 MSW**: handlers in `mocks/handlers/<group>.ts` matching CONTRACT.md exactly; seed data in `mocks/data/` (generic names and course codes, no real university). Enable in browser and in Vitest when `NEXT_PUBLIC_API_MOCK=1`. Include error, empty and slow variants switchable by query string (`?mock=empty|error|slow`) so every state can be shown.

**P4.6 Socket**: `lib/realtime/socket.ts` single connection after login, typed events, reconnect with backoff, exposes connection status for the "disconnected" banner; feeds Query cache updates.
