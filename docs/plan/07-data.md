## 7. Phase 4: Data layer

**P4.1 CONTRACT.md**: conventions (3.3) + one section per MVP route group: Auth (Better Auth endpoints used), Communities, Q&A, Resources, Search, Health. Follow 3.4. Backend P1 (health, storage) is built; P2 onward may be DRAFT.

**P4.2 `lib/api/client.ts`**: `fetch` to same-origin `/api/v1`, `credentials: 'include'`, JSON, 30 s timeout with AbortController, typed `ApiError { status, code, message, details? }`, one retry for GETs on network errors only, 401 handler (3.2), 429 handler (lockout or AI quota). `lib/api/error-codes.ts` and `lib/limits.ts` mirror the backend constants with a comment naming the source commit.

**P4.3 Auth**: `lib/auth/client.ts` (Better Auth client), `useCurrentUser()` (name, email, role, status), `requireRole` helper for server layouts, sign-out that clears the query cache.

**P4.4 Query**: `QueryClientProvider`, `staleTime` 30 s default, keys in `lib/api/keys.ts`, an invalidation map (e.g. new answer → thread + question list; join → My Courses + community). Optimistic updates only for votes, accept and join/leave, with rollback.

**P4.5 MSW**: handlers per route group in `mocks/handlers/`, shapes from CONTRACT.md, seed data in `mocks/data/` (generic course codes such as CS-212, no university names), includes Better Auth endpoints. State switches by query string `?mock=empty|error|slow|quota|fallback|locked` so every state can be shown and tested.

**P4.6 Upload helper**: `XMLHttpRequest`-based multipart upload (fetch has no upload progress) with progress events, cancel, and retry against the same resource id; validates type and size first using `lib/limits.ts`.
