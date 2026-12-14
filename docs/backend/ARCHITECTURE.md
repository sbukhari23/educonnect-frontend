# Backend architecture (frontend view)

Source: [architecture.md](https://github.com/Hassan-Shahid123/educonnect-backend/blob/d80a7db/docs/architecture.md) and [setup.md](https://github.com/Hassan-Shahid123/educonnect-backend/blob/d80a7db/docs/setup.md) at `d80a7db`.

- One Express 5 service (TypeScript, Node ≥22) with PostgreSQL + pgvector (Drizzle) and private Supabase Storage. No Redis or message broker.
- Built (at `d80a7db`): foundation, Better Auth sign-in and roles, course communities, Q&A. Not built: search and AI, resources. Post-MVP: groups, mentorship, chat, notifications, reputation, moderation.
- Request order: helmet → CORS (single origin, credentials) → Better Auth → JSON parser (1 MB) → app routes → 404 → error envelope.
- Local run: `npm run db:migrate`, `npm run db:seed` (dev admin), `npm run dev` on port 4000; check `/api/v1/health`.
- Deployment is pending: Render (API), Vercel (web), Supabase (database and files). Production URLs are not set.
- Slow work (embeddings) will run in an in-process job queue, so a new post may not be searchable at once.
