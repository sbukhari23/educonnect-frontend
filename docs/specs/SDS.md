> **Reference copy.** Markdown conversion of the EduConnect Software Design Specification v1.0 (`EduConnect_SDS.docx`, 2026-12-08). The Word file is the official version; if they differ, the Word file wins. Screen figures point to `docs/design/screens/`. Read sections with grep or line ranges; do not load the whole file.

**Software Design Specification**

**EduConnect: Collaborative Learning & Tutor Marketplace Platform**

By

Hassan Shahid 464485

Syed Muneeb Ur Rehman Bukhari 465315

**Advisor:**

Dr. Bilal Ali

**Co-Advisor:**

Naema Asif

**Bachelor of Engineering in Software Engineering (2023–2027)**

Department of Computing

School of Electrical Engineering and Computer Science (SEECS)

National University of Sciences & Technology (NUST)

December 2026

## Contents

- [1. Introduction](#1-introduction)
  - [1.1 Project Scope and Modules Covered](#11-project-scope-and-modules-covered)
  - [1.2 Document Organisation](#12-document-organisation)
- [2. Design Methodology and Software Process Model](#2-design-methodology-and-software-process-model)
  - [2.1 Design Methodology](#21-design-methodology)
  - [2.2 Software Process Model](#22-software-process-model)
- [3. System Overview](#3-system-overview)
  - [3.1 Architectural Design](#31-architectural-design)
  - [3.2 Scalability Considerations](#32-scalability-considerations)
- [4. Design Models](#4-design-models)
  - [4.1 Data Flow Diagrams](#41-data-flow-diagrams)
  - [4.2 Activity Diagrams](#42-activity-diagrams)
  - [4.3 State Transition Diagrams](#43-state-transition-diagrams)
- [5. Data Design](#5-data-design)
  - [5.1 Data Dictionary](#51-data-dictionary)
- [6. User Interface Design](#6-user-interface-design)
  - [6.1 Screen Images](#61-screen-images)
  - [6.2 Screen Objects and Actions](#62-screen-objects-and-actions)

**Revision History**

| **Name** | **Date** | **Reason for changes** | **Version** |
|---|---|---|---|
| Hassan Shahid, Syed Muneeb Ur Rehman Bukhari | 5 Dec 2026 | Initial draft | 0.1 |
| Hassan Shahid, Syed Muneeb Ur Rehman Bukhari | 8 Dec 2026 | Review against the FYP guidelines: cover page, A4 layout, subsystem descriptions, design diagrams redrawn, schema corrections, user interface screens (Section 6) | 0.2 |
| Hassan Shahid, Syed Muneeb Ur Rehman Bukhari | 12 Dec 2026 | Aligned with SRS 1.0: answer voting, file types, closed questions, Better Auth sessions and the auth_account table; scalability considerations (Section 3.2); final version for the mid defence | 1.0 |

**Application Evaluation History**

| **Comments (by committee)** | **Action Taken** |
|---|---|
| | |
| | |

Supervised by: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ Date: \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

# 1. Introduction

This Software Design Specification (SDS) describes the architecture, design models, database design, and user interface structure for EduConnect (version 1.0), a web platform for peer learning in university course communities. It translates the Software Requirements Specification (SRS, covering FR-001 to FR-117, NFR-1 to NFR-51, and BR-1 to BR-10) into a technical design for implementation, testing, and evaluation.

## 1.1 Project Scope and Modules Covered

EduConnect brings academic peer support into one browser-based platform organised around university courses. It supports four user classes: Visitors (before login), Students, Peer Mentors, and Administrators (who also serve as moderators). Key features include course Q&A, AI-assisted semantic search, source-linked summaries, automatic tagging, study resource sharing, study groups with scheduled voice and video sessions, free peer mentorship, real-time messaging, contribution-based reputation, and AI-assisted moderation with human final decisions.

Per SRS Section 1.4, version 1.0 excludes paid tutoring or payment processing (BR-5), AI-generated solutions to graded assignments (FR-037), automated AI moderation decisions without human approval (FR-098), native mobile apps, integration with university systems, and non-English or right-to-left interfaces (NFR-43, NFR-46). Table 1.1 maps the nine backend modules (SS-1 to SS-9) to the SRS.

**Table 1.1: EduConnect Modules and SRS Feature Coverage**

- Module (Subsystem) | SRS Features and FRs | Scope Covered
- SS-1: Identity and Access | 4.1 (FR-001 to FR-017) | Registration, email verification, login and sessions, password reset, role-based access, profiles, privacy, onboarding, and account deletion.
- SS-2: Communities and Q&A | 4.2 (FR-018 to FR-024); 4.3 (FR-025 to FR-031, FR-117) | Course communities, memberships, requests, questions, answers, comments, voting, accepted/verified answers, and sorting/filtering.
- SS-3: Resources | 4.4 (FR-043 to FR-052) | Resource upload and validation (up to 25 MB), private storage, similarity warnings, topic collections, and authenticated download.
- SS-4: Study Groups and Sessions | 4.5 (FR-053 to FR-066, FR-116) | Study groups, roles, goals, tasks, AI task extraction, session scheduling, Jitsi rooms, check-ins, and attendance history.
- SS-5: Peer Mentorship | 4.6 (FR-067 to FR-076) | Mentor verification requests, ranked search, mentorship requests (72-hour expiry), and mentor ratings/reviews.
- SS-6: Search and AI Assistance | 4.3 (FR-032 to FR-042); AI parts of 4.4 to 4.6 | Semantic search with keyword fallback, duplicate detection, source-linked summaries, auto-tagging, daily AI limits (50/day), and data minimisation.
- SS-7: Communication and Notifications | 4.7 (FR-077 to FR-086) | Real-time Socket.IO chat (group, channel, direct), offline delivery, presence, resend support, blocking, and notification settings.
- SS-8: Reputation | 4.8 (FR-087 to FR-094) | Points for accepted/verified answers, resources, and mentorship; levels, privileges, mentor rating aggregation, and point reversal.
- SS-9: Moderation and Administration | 4.9 (FR-095 to FR-106); 4.10 (FR-107 to FR-115) | Async AI screening, admin moderation queue, human decisions, appeals, reports, blocking, mentor verification, user management, and audit logs.

## 1.2 Document Organisation

The remainder of this document is organised as follows:

- **Section 2:** Design methodology and software process model.

- **Section 3:** System overview, context diagram, layered architecture, and subsystem dependencies.

- **Section 4:** Data flow diagrams (Levels 0 to 2), activity diagrams, and state transition diagrams.

- **Section 5:** Entity relationship diagrams, PostgreSQL schema, normalisation, and data dictionary.

- **Section 6:** User interface overview, screen images, and screen objects and actions.

Identifiers match the SRS: FR-nnn (functional requirements), NFR-n (nonfunctional requirements), BR-n (business rules), SS-n (subsystems), and TBD-n (open items).

# 2. Design Methodology and Software Process Model

## 2.1 Design Methodology

EduConnect follows a procedural and functional modular design methodology rather than an object-oriented class hierarchy. The Express.js backend is divided into nine feature modules (SS-1 to SS-9) made of stateless route handlers and service functions that communicate only through defined interfaces (NFR-47). On the client side, the Next.js and React interface uses modular functional components that call the REST API and Socket.IO gateway without holding business rules. No class diagram is included because the design has no class hierarchy; the data flow, activity, state, and entity relationship diagrams describe it instead.

This methodology is chosen for four practical reasons:

- **Direct fit for web workflows:** HTTP endpoints and background jobs process incoming data in clear request-to-database steps, which maps naturally to stateless functions rather than persistent in-memory objects.

- **Simplicity and testability:** Separate feature modules with plain function boundaries keep business logic easy to read, unit test (NFR-25), and maintain by a two-member team.

- **Clean separation of data and services:** Data integrity rules stay in PostgreSQL (NFR-26 to NFR-29), while external providers such as Gemini, Jitsi Meet, and Resend sit behind small replaceable adapters (NFR-49).

- **Alignment with procedural design models:** Functional decomposition aligns directly with Data Flow Diagrams (DFDs) and Activity Diagrams, which model how data moves across processes and data stores.

## 2.2 Software Process Model

EduConnect is developed using an Agile iterative and incremental process model across the September 2026 to March 2027 project schedule for a two-member team using Git version control. Requirements from the SRS are grouped into short iterations ordered by priority: High-priority core modules (authentication, communities, Q&A, resources, and moderation) are built first, followed by Medium-priority features (reputation) and final hardening.

This process model suits the project for four main reasons:

- **Early working builds:** Each increment produces a working, testable slice of the system and avoids late integration issues across the frontend, API, and database.

- **Early risk reduction:** External integrations (Gemini API, Supabase Storage, Jitsi Meet, Resend) and their fallbacks (NFR-12) can be verified early while core features are still being built.

- **Frequent feedback:** Regular supervisor reviews at the end of each increment help verify alignment with requirements and keep scope under control.

- **Support for evolving details:** Pending items from SRS Appendix B (such as retention periods under TBD-9 and community guideline content under TBD-10) and later features such as student verification (FR-004) can be added in later iterations without blocking core work.

**Table 2.1: Incremental Delivery Plan**

- Increment | Modules Included | Key Deliverable
- Increment 1: Foundation | SS-1 (Identity & Access), Core Database Schema | User registration, email verification, Better Auth sessions, RBAC, and profile privacy.
- Increment 2: Core Learning & AI | SS-2 (Communities & Q&A), SS-3 (Resources), SS-6 (Search & AI) | Course communities, Q&A threads, 25 MB resource uploads, vector search, and AI summaries.
- Increment 3: Collaboration & Safety | SS-4 (Study Groups), SS-5 (Mentorship), SS-7 (Chat), SS-9 (Moderation) | Study groups, Jitsi sessions, mentor discovery, Socket.IO chat, and admin moderation queue.
- Increment 4: Engagement & Testing | SS-8 (Reputation), System Verification | Point rules, privilege thresholds, full integration, and OWASP ZAP security check.

# 3. System Overview

EduConnect is a mobile-first web platform for peer learning inside university course communities. It serves four user roles: Visitors (before login), Students, Peer Mentors, and Administrators (who also act as moderators). The system authenticates users, enforces role-based access, stores course Q&A threads and study resources, supports real-time messaging and scheduled study sessions, provides AI-assisted search, summaries, tagging, and moderation screening, and gives Administrators tools to manage users and safety.

The platform runs as a layered client-server web application. A Next.js and React web client (hosted on Vercel) communicates over HTTPS with a single modular Express.js backend (hosted on Render). All persistent data, including relational records, vector embeddings, active sessions, and background jobs, is stored in one PostgreSQL database with the pgvector extension. External services sit behind an integration boundary: the Gemini API for AI tasks, Supabase Storage for uploaded files, Jitsi Meet for live voice and video, and Resend for emails. This setup avoids microservices or a separate message broker, fits the 200 concurrent user target (NFR-6) and free-tier hosting, and implements the choices recorded under SRS TBD-2 and TBD-8.

![Figure 3.1: High-Level System Context (Box-and-Line Diagram)](media/sds-fig-3-1.png)

**Figure 3.1: High-Level System Context (Box-and-Line Diagram)**

As shown in Figure 3.1, all browser requests go through the web client to the backend REST API and WebSocket channel, except live voice and video media, which flow directly between user browsers and Jitsi Meet.

## 3.1 Architectural Design

EduConnect uses a five-layer client-server architecture with a feature-based modular backend. Backend modules organise route handlers and service functions by subsystem rather than class hierarchies, enforcing least privilege, server-side validation, and strict module boundaries. The primary quality attributes are security, reliability, and usability, followed by maintainability (NFR-13, NFR-16, NFR-25, NFR-47). Table 3.1 summarises the core architectural decisions.

**Table 3.1: Key Architectural Decisions**

| **Decision** | **Rationale** | **Requirements** |
|---|---|---|
| Five-layer separation | Isolates UI, API validation, business logic, database access, and external providers so changes stay localised and API keys remain on the server. | NFR-13, NFR-16, NFR-25 |
| Single modular monolith | Provides clear internal boundaries for nine subsystems without distributed deployment overhead. | NFR-6, NFR-25, NFR-47 |
| Better Auth database sessions | A signed session token in an httpOnly cookie is checked against the PostgreSQL session record, so logout, suspension, and password resets revoke access immediately. | NFR-15, NFR-16, FR-008, FR-108 |
| PostgreSQL with pgvector | Holds relational data, full-text indexes, vector embeddings, sessions, and job queues in one store without Redis. | NFR-22, NFR-26 to NFR-29 |
| In-process background jobs | Stores new content quickly (within 2 s) and runs slow AI screening, tagging, embedding, and email tasks asynchronously. | NFR-2, NFR-7 |
| Provider adapters and Socket.IO | Keeps core features working if external services fail and delivers real-time chat and alerts without polling. | NFR-5, NFR-12, NFR-49 |

![Figure 3.2: Five-Layer System Architecture of EduConnect](media/sds-fig-3-2.png)

**Figure 3.2: Five-Layer System Architecture of EduConnect**

Figure 3.2 illustrates how requests flow downward through the five layers. Only the services layer invokes the integration layer. Because free-tier hosting on Render or Supabase may sleep when idle, queued background jobs resume automatically on wake-up. Table 3.2 defines each layer, and Table 3.3 lists external provider fallbacks.

Availability and backup: the first release runs on free-tier services, so the 99% availability target is a goal rather than a provider guarantee. Render may put the backend to sleep when idle and Supabase may pause an inactive project; a scheduled health check keeps both active. Because the Supabase free plan offers no downloadable backups, a daily scheduled job dumps the database and copies uploaded files to separate storage, keeps them for 7 days, and is restore-tested before release (NFR-11). Development uses a local PostgreSQL instance with pgvector; production uses Supabase.

**Table 3.2: Architectural Layers and Responsibilities**

| **Layer** | **Components** | **Core Responsibility** |
|---|---|---|
| Presentation | Next.js, React, TypeScript web client (Vercel) | Renders responsive role-based views, validates basic inputs, and calls only the backend REST and Socket.IO APIs. |
| Application | Express.js REST API (Render), auth middleware, job runner | Validates session cookies against active sessions (Better Auth), enforces RBAC, validates payloads, writes audit logs, and executes background jobs. |
| Services | Nine feature subsystems (SS-1 to SS-9) | Implements all domain business logic, transaction rules, and SRS business rules. |
| Data | PostgreSQL with pgvector (Supabase managed; local instance in development) | Stores all application entities, sessions, embeddings, and job queues while enforcing constraints and uniqueness. |
| Integration | Gemini API, Supabase Storage, Jitsi Meet, Resend, Socket.IO | Wraps external APIs behind replaceable adapters, so that the services layer does not depend on a particular provider. |

**Table 3.3: External Services and Fallback Behaviour**

| **External Service** | **Used For** | **Fallback if Unavailable** |
|---|---|---|
| Gemini API (LLM) | Summaries, auto-tagging, task extraction, and moderation screening (FR-034, FR-038, FR-058, FR-095). | AI features paused; content screening stays pending and is retried (FR-105). |
| Gemini API (Embeddings) | Semantic search and duplicate/similarity checks (FR-032, FR-033, FR-047). | Falls back to PostgreSQL full-text keyword search (FR-040). |
| Supabase Storage | Private bucket for resource files up to 25 MB (FR-044, NFR-18). | Upload rejected with retry option while preserving entered metadata (FR-045). |
| Jitsi Meet | Live voice and video in study session rooms (FR-063); media bypasses backend. | Session continues in audio-only or text chat mode (FR-063). |
| Resend | Verification and password reset emails via background jobs (FR-003, FR-009). | Job retries automatically; user can request a new email link. |
| Socket.IO | Real-time chat messages, notifications, and presence (FR-077, FR-080, FR-084). | Client shows disconnected state and queues unsent messages for resend (FR-081). |

Core runtime flows coordinate across these layers as follows:

- **Authenticated REST requests:** Every protected HTTPS request carries the Better Auth session cookie, checked against an active PostgreSQL session within the 30-minute inactivity limit (NFR-15) and non-suspended account status, completing standard operations within 2 seconds (NFR-2).

- **Asynchronous content moderation:** New questions, answers, and resources are saved as pending_screening with a background job in one transaction. Clean items publish automatically; flagged items are held for Administrator review (FR-097, NFR-7).

- **Search and AI assistance:** Search queries are embedded via Gemini and ranked with pgvector cosine similarity, falling back to PostgreSQL keyword search if Gemini is unavailable or the 50/day limit is hit (BR-10).

- **Real-time messaging and sessions:** Authenticated Socket.IO connections deliver stored chat messages to online recipients who have not blocked the sender (NFR-5), while study session rooms provide Jitsi Meet links exclusively to group members.

Inside the services layer, dependencies among the nine subsystems are one-directional (Figure 3.3). Shared subsystems (SS-1, SS-6, SS-9) support feature subsystems (SS-2 to SS-5 and SS-7), which emit notification events to SS-7 and point events to SS-8. SS-9 modifies content visibility only through explicit hold, publish, and remove interfaces. Table 3.4 summarises each subsystem's dependencies and exported capabilities.

![Figure 3.3: Subsystem Component and Dependency Diagram](media/sds-fig-3-3.png)

**Figure 3.3: Subsystem Component and Dependency Diagram**

**Table 3.4: Subsystem Dependencies and Provided Interfaces**

| **Subsystem** | **Depends On** | **Provides to Other Subsystems** |
|---|---|---|
| SS-1: Identity and Access | PostgreSQL, Resend | Better Auth session checks, RBAC checks, account status and role updates. |
| SS-2: Communities and Q&A | SS-1, SS-6, SS-9 | Community and thread data, content status hooks, events to SS-7 and SS-8. |
| SS-3: Resources | SS-1, SS-6, SS-9, Supabase Storage | Resource listings, signed download links, events to SS-7 and SS-8. |
| SS-4: Study Groups and Sessions | SS-1, SS-6, SS-7, Jitsi Meet | Group lists, tasks, Jitsi session room links, attendance records. |
| SS-5: Peer Mentorship | SS-1, SS-6, SS-7, SS-9 | Verified mentor lists, mentorship requests, rating events to SS-8. |
| SS-6: Search and AI Assistance | Gemini API, PostgreSQL (pgvector) | Semantic/keyword search, duplicate checks, summaries, tags, task extraction. |
| SS-7: Communication and Notifications | SS-1, SS-9, Socket.IO | In-app notify(), direct conversation setup, session socket disconnect. |
| SS-8: Reputation | Events from SS-2, SS-3, SS-5, SS-9 | Point awards/reversals, privilege threshold checks, mentor rating averages. |
| SS-9: Moderation and Administration | SS-1, Gemini API, Job Runner | Async content screening, block checks, hold/publish/remove enforcement. |

Component descriptions: the interface of each subsystem is its exported functions (Table 5.4) and route group (Table 5.5), and its dependencies are in Table 3.4.

**SS-1: Identity and Access.** Module of routes and middleware. Owns accounts, sessions, tokens, and profiles, using the Better Auth library for registration, login, sessions, and password reset. Constraints: passwords are hashed, sessions expire after 30 minutes of inactivity, and 5 failed logins lock sign-in for 15 minutes. Resources: PostgreSQL and Resend. Processing: validates input, creates a database session through Better Auth (session token in an httpOnly cookie), and checks role and status on every protected request.

**SS-2: Communities and Q&A.** Module for communities, memberships, questions, answers, comments, votes, and accepted or verified answers. Constraints: members only; titles of 5 to 200 characters; one vote (up or down) per member per answer. Resources: PostgreSQL. Processing: stores a post as pending, requests screening, publishes it when cleared, and sends contribution events.

**SS-3: Resources.** Module for uploading, listing, previewing, and downloading files. Constraints: listed formats only, 25 MB per file, members only. Resources: private Supabase Storage and PostgreSQL metadata. Processing: validates type and size, stores the file, checks similarity, tags it, and serves short-lived links.

**SS-4: Study Groups and Sessions.** Module for groups, goals, tasks, and sessions. Composition: group, task, and session services. Constraints: unique group name per course, private content for members only, no sessions in the past. Resources: PostgreSQL and Jitsi Meet. Processing: creates a room name per session and records check-ins and attendance.

**SS-5: Peer Mentorship.** Module for mentor verification requests, search, requests, and ratings. Constraints: only verified mentors are listed, one pending request per mentor and course, expiry after 72 hours. Resources: PostgreSQL and the job queue. Processing: ranks mentors, records decisions, and marks a mentorship completed when the student rates it.

**SS-6: Search and AI Assistance.** Shared service module. Constraints: 50 AI requests per user per day, personal identifiers removed before data is sent, output labelled as AI-generated. Resources: Gemini API and pgvector. Processing: embeds and searches content, falls back to keyword search, summarises, tags, extracts tasks, and classifies text for screening.

**SS-7: Chat and Notifications.** Module with a Socket.IO gateway. Constraints: messages of at most 2,000 characters; blocked senders are not delivered. Resources: PostgreSQL. Processing: delivers a message at once, screens it afterwards and withdraws it if flagged, supports resend after reconnection, and filters notifications by preference.

**SS-8: Reputation.** Module for points, levels, and privileges. Constraints: no points for own content or twice for one contribution; points are reversed on removal. Resources: PostgreSQL transactions. Processing: applies the current point rule to each contribution event and checks privilege thresholds.

**SS-9: Moderation and Administration.** Module for screening, reports, blocks, appeals, user management, mentor verification, and the audit log. Constraints: a person makes every final decision; unscreened content stays hidden. Resources: PostgreSQL, the job queue, and SS-6. Processing: queues screening, holds flagged items, applies Administrator decisions, and logs them.

## 3.2 Scalability Considerations

The design targets the capacity in SRS NFR-6 (200 concurrent and 2,000 registered users) on a single backend instance, and it keeps a path to larger loads that needs no change to the architecture in Section 3.1.

- Stateless backend: request handlers keep no user state in memory. Sessions live in PostgreSQL (Better Auth) and files in Supabase Storage, and nothing is written to the server’s local disk. A second backend instance can therefore run behind the hosting provider’s load balancer without code changes.

- Database load: indexes on the community feed, full-text search (GIN), semantic vectors (HNSW), and the partial unique rules keep common queries bounded; lists are paginated; and connections go through a connection pool (Supabase’s pooler in production).

- Background work: embeddings, screening, and emails run as jobs outside the request (NFR-2). The job runner claims rows with row locks (FOR UPDATE SKIP LOCKED), so additional runners, or a separate worker process, can be added without processing a job twice.

- File traffic: downloads and previews use short-lived signed URLs served directly by Supabase Storage, so large files do not pass through the backend after upload.

- AI cost and capacity: the limit of 50 AI requests per user per day (BR-10) bounds calls to Gemini, embeddings are created asynchronously, and keyword search takes over when the AI service is unavailable or the limit is reached (FR-040).

- Real-time and video (post-MVP features): one Socket.IO server is enough for the target load. Running several instances would need sticky sessions and a shared Socket.IO adapter; because the design excludes Redis, the PostgreSQL adapter is the intended option. Jitsi Meet carries all audio and video, and the backend only issues room links, so sessions add little backend load.

The first release runs on free hosting tiers, whose limits matter more than the design’s own limits at pilot scale. Table 3.5 lists them as published by the providers in December 2026.

**Table 3.5: Free-Tier Limits and Mitigations**

| **Service and plan** | **Published limit** | **Effect on EduConnect** | **Mitigation** |
|---|---|---|---|
| Render free web service (backend) | Spins down after 15 minutes without traffic and takes about one minute to wake; 750 free instance hours per month; may restart at any time; local file changes are lost. | The first request after an idle period is slow; long-running in-memory work can be interrupted. | Scheduled health check keeps the service awake; no local files; jobs are stored in the database and retried; a paid instance removes spin-down if needed for evaluation. |
| Supabase free (database and storage) | 500 MB database per project; 1 GB file storage; 5 GB egress; projects pause after one week of inactivity; no automatic backups. | Each embedded post needs about 3 KB for its 768-dimension vector plus index space; resources at up to 25 MB each fill 1 GB quickly. | Monitor database and storage size; scheduled database dump and file copy (Section 3.1, availability and backup); the Pro plan raises the limits (8 GB database, 100 GB storage) and removes pausing. |

Scaling past the pilot therefore follows a fixed order: move to paid tiers, add a separate job worker, then add backend instances. Each step keeps the same modules, database, and interfaces.

# 4. Design Models

EduConnect uses procedural and functional design models covering data flows, core activity workflows, and entity lifecycles across the nine backend subsystems.

## 4.1 Data Flow Diagrams

Figure 4.1 shows the Level 0 context diagram, defining system boundaries between the four user roles (Visitor, Student, Peer Mentor, Administrator) and external services (Gemini API, Supabase Storage, Resend, and Jitsi Meet).

![Figure 4.1: Data Flow Diagram, Level 0 (Context)](media/sds-fig-4-1.png)

**Figure 4.1: Data Flow Diagram, Level 0 (Context)**

Figure 4.2 decomposes the platform into seven internal processes (1.0 to 7.0) and seven logical data stores (D1 to D7) while preserving all external inputs and outputs from Figure 4.1. Processes 2.0 and 3.0 group related modules (SS-4 with SS-5, and SS-2 with SS-3).

![Figure 4.2: Data Flow Diagram, Level 1](media/sds-fig-4-2.png)

**Figure 4.2: Data Flow Diagram, Level 1**

Figure 4.3 expands Process 3.0 (Community Content) into four sub-processes covering communities, Q&A threads, resource uploads, and answer voting/verification. It remains balanced with Level 1 flows across Student, Peer Mentor, D3, Supabase Storage, Process 6.0 (content screening), and Process 7.0 (contribution events).

![Figure 4.3: Data Flow Diagram, Level 2 (Process 3.0: Community Content)](media/sds-fig-4-3.png)

**Figure 4.3: Data Flow Diagram, Level 2 (Process 3.0: Community Content)**

Figure 4.4 expands Process 6.0 (Moderation and Administration) into four sub-processes for automated screening, queue/report review, removal appeals, and user/mentor administration. All external and inter-process flows balance with Level 1 (Administrator, Gemini API, D6, Processes 3.0 and 5.0 screening inputs, and Process 7.0 reversals).

![Figure 4.4: Data Flow Diagram, Level 2 (Process 6.0: Moderation and Administration)](media/sds-fig-4-4.png)

**Figure 4.4: Data Flow Diagram, Level 2 (Process 6.0: Moderation and Administration)**

## 4.2 Activity Diagrams

Figures 4.5 to 4.8 illustrate the primary end-to-end workflows across Q&A, resource sharing, study sessions, and content moderation.

Figure 4.5 shows how a student searches for similar answered threads before submitting a question, passes validation and AI screening, and accepts an answer to award points.

![Figure 4.5: Activity Diagram, Ask and Answer a Question](media/sds-fig-4-5.png)

**Figure 4.5: Activity Diagram, Ask and Answer a Question**

Figure 4.6 illustrates the two-step resource upload flow: file type/size validation (up to 25 MB), metadata retention on retry, moderation screening, similarity warnings, and publication into course collections.

![Figure 4.6: Activity Diagram, Upload an Academic Resource](media/sds-fig-4-6.png)

**Figure 4.6: Activity Diagram, Upload an Academic Resource**

Figure 4.7 captures study session scheduling (rejecting past start times), member verification upon joining the Jitsi/chat room, optional goals and check-ins without penalties, and post-session AI chat summarisation.

![Figure 4.7: Activity Diagram, Schedule and Attend a Study Session](media/sds-fig-4-7.png)

**Figure 4.7: Activity Diagram, Schedule and Attend a Study Session**

Figure 4.8 models asynchronous AI moderation screening, withholding flagged content for a mandatory human Administrator decision (FR-098), and processing author appeals.

![Figure 4.8: Activity Diagram, Content Moderation and Review](media/sds-fig-4-8.png)

**Figure 4.8: Activity Diagram, Content Moderation and Review**

## 4.3 State Transition Diagrams

Figures 4.9 to 4.11 define the lifecycle states and transitions for moderated content, study groups and sessions, and peer mentorship.

Figure 4.9 models the moderation lifecycle for questions, answers, comments, and resources. In the Section 5 database schema, resources also begin in awaiting_file before upload completes, and appealed removals keep post.status = 'removed' while moderation_item.appeal_status tracks pending, upheld, or overturned.

![Figure 4.9: State Transition Diagram, Content Moderation Status](media/sds-fig-4-9.png)

**Figure 4.9: State Transition Diagram, Content Moderation Status**

Figure 4.10 models study session and group membership states. In the Section 5 database schema, the conceptual session state ended maps to study_session.status = 'completed'.

![Figure 4.10: State Transition Diagram, Study Session and Group Membership Status](media/sds-fig-4-10.png)

**Figure 4.10: State Transition Diagram, Study Session and Group Membership Status**

Figure 4.11 models mentorship requests (with 72-hour expiry under TBD-3) and mentor credential verification. In the Section 5 database schema, mentorship_request.status becomes 'completed' when the student rates the mentorship, and the verification state more_info maps to mentor_verification.status = 'info_requested'.

![Figure 4.11: State Transition Diagram, Mentorship Request and Mentor Verification Status](media/sds-fig-4-11.png)

**Figure 4.11: State Transition Diagram, Mentorship Request and Mentor Verification Status**

# 5. Data Design

EduConnect stores all persistent relational records, login sessions, background jobs, full-text indexes, and 768-dimensional semantic vectors in one PostgreSQL 15+ database with the pgvector extension. The schema comprises 33 tables, 277 columns, 67 foreign keys, and one shared domain (notification_event_type). Uploaded files reside in a private Supabase Storage bucket, represented in PostgreSQL by metadata and storage paths in stored_file. Supported upload formats are PDF, DOCX, PPTX, TXT, JPG, PNG, and MP4, each limited to 25 MB (FR-044, TBD-4). The CHECK constraint on stored_file.mime_type will be updated to allow exactly these formats, including video/mp4.

Primary keys use uuid (gen_random_uuid()) for entities exposed in URLs, bigint identity for append-only logs and queues (point_transaction, audit_log, job), and composite keys for associative tables. Fixed enumerations use CHECK constraints rather than lookup tables, and all timestamps use timestamptz in UTC. Records are retired by status or anonymised on account deletion (FR-017) rather than hard-deleted, using ON DELETE RESTRICT for user/community/post links, CASCADE for owned child rows, and SET NULL for optional references. Related domain concepts are consolidated into shared tables such as post (questions, answers, comments, resources), stored_file, group_task (goals and tasks), session_participant, moderation_item (flags and appeals), and audit_log. Table 5.1 summarises key indexing decisions.

**Table 5.1: Key Indexing and Vector Search Strategy**

| **Index** | **Definition** | **Purpose** |
|---|---|---|
| ix_post_embedding_hnsw | HNSW on embedding (vector_cosine_ops, m=16, ef_construction=64), partial WHERE status='published' AND post_type\<\>'comment' | Supports semantic search and duplicate checks (FR-032, FR-033, FR-047) using 768-dim Gemini embeddings while excluding held/removed items (FR-039). |
| ix_post_search_gin | GIN on generated tsvector (title \|\| body), same partial filter | Supports English full-text keyword search and fallback when Gemini is unavailable or the 50/day limit is reached (FR-040). |
| ix_post_feed | (community_id, post_type, created_at DESC) WHERE status='published' | Accelerates community Q&A and resource feeds and type-filtered queries (FR-021, FR-030). |
| Partial unique indexes | uq_post_one_accepted, uq_request_one_pending, uq_verification_open, uq_item_open, uq_group_one_owner, uq_community_code | Enforces single active/accepted/open rules under concurrency while preserving historical rows (FR-024, FR-027, FR-070, NFR-27). |
| Queue indexes | ix_job_due, ix_request_expiry, ix_item_queue | Indexes only pending jobs, expiring mentorship requests, and open moderation/appeal items (FR-072, FR-097, NFR-28). |

Figures 5.1 to 5.4 present the Entity Relationship Diagrams in crow's-foot notation. At the parent side, two bars indicate mandatory one and a bar with a circle indicates optional one; at the child side, a crow's foot with a circle indicates zero or many. All many-to-many relationships are resolved through associative tables.

![Figure 5.1: Overview Entity Relationship Diagram (All 33 Tables)](media/sds-fig-5-1.png)

**Figure 5.1: Overview Entity Relationship Diagram (All 33 Tables)**

![Figure 5.2: ERD, Identity, Communities, and Content (SS-1, SS-2, SS-3, SS-6)](media/sds-fig-5-2.png)

**Figure 5.2: ERD, Identity, Communities, and Content (SS-1, SS-2, SS-3, SS-6)**

![Figure 5.3: ERD, Study Groups and Communication (SS-4, SS-7)](media/sds-fig-5-3.png)

**Figure 5.3: ERD, Study Groups and Communication (SS-4, SS-7)**

![Figure 5.4: ERD, Mentorship, Reputation, and Moderation (SS-5, SS-8, SS-9)](media/sds-fig-5-4.png)

**Figure 5.4: ERD, Mentorship, Reputation, and Moderation (SS-5, SS-8, SS-9)**

Normalisation: All 33 tables satisfy Third Normal Form (3NF). Every column holds an atomic value (1NF), associative tables with composite keys store only attributes dependent on the full key (2NF), and non-key columns depend solely on the primary key (3NF), with aggregates such as vote counts and mentor average ratings computed at query time. Three deliberate denormalisations (Table 5.2) support query performance and historical accuracy.

Authentication tables: Better Auth (SRS EIR-16) is configured with app_user as its user model (extended with role and status), user_session as its session model, auth_token as its verification model, and auth_account as its account model. For email-and-password sign-in, auth_account holds one row per user with provider_id 'credential' and the salted password hash (NFR-14); Better Auth’s field names are mapped to the snake_case columns in Table 5.3.

**Table 5.2: Deliberate Denormalisation**

| **Column** | **Redundancy** | **Justification and Safeguard** |
|---|---|---|
| post.community_id (on answers/comments) | Duplicates parent post community_id | Enables single-table HNSW, GIN, and feed filtering without joins; composite FK (parent_id, community_id) prevents mismatch. |
| app_user.reputation_points | Running sum of awarded point_transaction rows | Avoids summing ledger rows on every profile or privilege check (FR-088, FR-089); updated atomically in the ledger transaction. |
| point_transaction.points | Copies active point_rule value at award time | Ensures later point rule changes apply only to future contributions (FR-094). |

## 5.1 Data Dictionary

Table 5.3 lists all 33 database entities in alphabetical order with their primary keys, key attributes, PostgreSQL data types, and SRS traceability. Because EduConnect follows a procedural design, Table 5.4 documents the exported internal service functions and their parameters, and Table 5.5 summarises the external API route groups and real-time functionality.

**Table 5.3: Alphabetical Data Dictionary of Database Entities**

| **Entity (Table)** | **Key Attributes and Types** | **Description and SRS Traceability** |
|---|---|---|
| answer_vote | PK/FK post_id (uuid), PK/FK user_id (uuid), value (smallint: -1 or 1), created_at (timestamptz) | Stores one upvote or downvote per member per answer, which the member can change or remove; trigger blocks self-voting (FR-029). |
| app_user | PK id (uuid), email (text UQ), role (text), status (text), suspension_reason (text?), email_verified_at (timestamptz?), university_verified_at (timestamptz?), failed_login_count (smallint), locked_until (timestamptz?), onboarding_completed_at (timestamptz?), deletion_requested_at (timestamptz?), terms_version (text?), terms_accepted_at (timestamptz?), dm_policy (text), hide_presence (boolean), reputation_points (integer), ai_request_count (smallint), ai_count_date (date), created_at/updated_at (timestamptz) | Core user account, credentials, role (student, peer_mentor, admin), account status, lockout state, and per-user daily AI/privacy settings (FR-001 to FR-017, FR-040, FR-080, FR-083, FR-108, NFR-35); university_verified_at is reserved for later student verification (FR-004). |
| audit_log | PK id (bigint identity), FK actor_id (uuid?), category (text), action (text), target_type (text?), target_id (uuid?), reason (text?), detail (jsonb?), created_at (timestamptz) | Append-only log of admin, moderation, and security events; application role has INSERT/SELECT only (FR-104, FR-114, NFR-20). |
| auth_account | PK id (uuid), FK user_id (uuid), provider_id (text), account_id (text), password_hash (text?), created_at (timestamptz), updated_at (timestamptz); UQ (provider_id, account_id) | Better Auth account records; the credential row stores the salted password hash used for login and password reset (FR-005, FR-009, FR-010, NFR-14). |
| auth_token | PK id (uuid), FK user_id (uuid), token_type (text), token_hash (text UQ), expires_at (timestamptz), used_at (timestamptz?), created_at (timestamptz) | Single-use hashed tokens for email verification (24 h) and password reset (1 h) (FR-003, FR-009, NFR-15). |
| community | PK id (uuid), code (text UQ active/archived), name (text), description (text?), status (text), FK requested_by (uuid?), FK decided_by (uuid?), decision_reason (text?), created_at/updated_at (timestamptz) | Course community and student community requests (status: requested, active, rejected, archived) (FR-018, FR-021, FR-023, FR-024). |
| community_membership | PK/FK user_id (uuid), PK/FK community_id (uuid), interest (text: enrolled/interested), joined_at (timestamptz) | Associative entity linking users to joined or selected communities under My Courses (FR-013, FR-019, FR-020, FR-022). |
| content_tag | PK/FK post_id (uuid), PK tag (text), source (text: ai/user), created_at (timestamptz) | Course or topic tags on questions and resources; drives automatic topic collections (FR-038, FR-048, FR-049). |
| conversation | PK id (uuid), conversation_type (text: group/course_channel/direct), FK study_group_id (uuid? UQ), FK community_id (uuid? UQ), FK user_a_id (uuid?), FK user_b_id (uuid?), created_at (timestamptz) | Represents a group chat, course channel, or direct message pair (enforces user_a_id \< user_b_id) (FR-063, FR-073, FR-077). |
| conversation_read | PK/FK conversation_id (uuid), PK/FK user_id (uuid), last_read_at (timestamptz) | Tracks each user's last-read timestamp per conversation for unread indicators (FR-079). |
| group_member | PK/FK group_id (uuid), PK/FK user_id (uuid), role (text), status (text: invited/requested/active), joined_at (timestamptz?), created_at (timestamptz) | Links members to study groups with role (owner, organiser, note_taker, member); enforces one owner and member_limit (FR-054 to FR-056). |
| group_task | PK id (uuid), FK group_id (uuid), kind (text: goal/task), FK goal_id (uuid?), title (text), FK assignee_id (uuid?), due_date (date?), completed_at (timestamptz?), source (text: manual/ai_extracted), FK created_by (uuid?), created_at/updated_at (timestamptz) | Stores shared study group goals and assignable tasks, including AI-extracted tasks (FR-057 to FR-059). |
| job | PK id (bigint identity), job_type (text), payload (jsonb), status (text), attempts (smallint), max_attempts (smallint), run_after (timestamptz), last_error (text?), created_at (timestamptz), completed_at (timestamptz?) | In-database background job queue for screen_content, embed_content, tag_content, send_email, and expire_requests (NFR-7, NFR-28). |
| mentor_availability | PK id (uuid), FK mentor_id (uuid), weekday (smallint 1-7), start_time (time), end_time (time) | Weekly recurring availability slots for a Peer Mentor; requires end_time \> start_time (FR-014, FR-068, FR-076). |
| mentor_expertise | PK id (uuid), FK mentor_id (uuid), FK community_id (uuid), topic (text?), created_at (timestamptz) | Maps a Peer Mentor to courses and optional topics for mentor matching (FR-014, FR-068, FR-069, FR-076). |
| mentor_verification | PK id (uuid), FK mentor_id (uuid), FK credential_file_id (uuid), note (text?), status (text), FK reviewer_id (uuid?), decision_reason (text?), submitted_at (timestamptz), decided_at (timestamptz?) | Tracks Peer Mentor credential submissions and Administrator review decisions (pending, info_requested, approved, rejected) (FR-067, FR-110, FR-111). |
| mentorship_request | PK id (uuid), FK student_id (uuid), FK mentor_id (uuid), FK community_id (uuid), topic (text?), message (text), status (text), created_at (timestamptz), expires_at (timestamptz), responded_at (timestamptz?), rating (smallint 1-5?), review (text?), rated_at (timestamptz?) | Stores student requests to verified mentors, 72-hour expiry, outcomes, and post-mentorship ratings/reviews (FR-070 to FR-075, FR-093). |
| message | PK id (uuid), FK conversation_id (uuid), FK sender_id (uuid), body (text 1-2000), status (text), client_msg_id (uuid), created_at (timestamptz) | Chat message with moderation status and unique (sender_id, client_msg_id) for idempotent resend (FR-077 to FR-083, FR-095). |
| moderation_item | PK id (uuid), FK post_id (uuid?), FK message_id (uuid?), FK user_id (uuid?), source (text), reason (text), status (text), FK decided_by (uuid?), decided_at (timestamptz?), decision_reason (text?), appeal_text (text?), appeal_status (text?), FK appeal_decided_by (uuid?), appeal_decided_at (timestamptz?), created_at (timestamptz) | Administrator moderation queue entry for flagged posts, messages, or users, including final decisions and appeals (FR-096 to FR-101, FR-112). |
| notification | PK id (uuid), FK user_id (uuid), event_type (notification_event_type), entity_type (text?), entity_id (uuid?), created_at (timestamptz), read_at (timestamptz?) | In-app user notifications across Q&A, groups, mentorship, and moderation events (FR-084, FR-086). |
| notification_preference | PK id (uuid), FK user_id (uuid), event_type (notification_event_type), FK group_id (uuid?), is_enabled (boolean) | Per-user notification toggles by event type and optional study group (FR-085). |
| point_rule | PK id (uuid), event_type (text), points (smallint 0-1000), effective_from (timestamptz), FK created_by (uuid) | Versioned Administrator point values for answer_accepted, answer_verified, resource_published, mentorship_completed (FR-087, FR-094). |
| point_transaction | PK id (bigint identity), FK user_id (uuid), event_type (text), points (smallint), FK source_post_id (uuid?), FK source_request_id (uuid?), status (text: awarded/reversed), awarded_at (timestamptz), reversed_at (timestamptz?) | Immutable-style reputation ledger preventing duplicate awards and supporting reversal on moderation removal (FR-087, FR-091, FR-092). |
| post | PK id (uuid), post_type (text: question/answer/comment/resource), FK community_id (uuid), FK author_id (uuid), FK parent_id (uuid?), title (text? 5-200), body (text? \<=20000), status (text), thread_state (text?), accepted_at (timestamptz?), FK verified_by (uuid?), verified_at (timestamptz?), embedding (vector(768)?), embedding_model (text?), search_text (tsvector generated), created_at (timestamptz), edited_at (timestamptz?) | Unified table for community Q&A threads, comments, and resource metadata, with moderation status and vector/full-text search columns (FR-025 to FR-052). |
| profile | PK/FK user_id (uuid), full_name (text), university (text?), program (text?), year_of_study (smallint 1-8?), bio (text? \<=1000), FK avatar_file_id (uuid?), show_university/show_program/show_year/show_bio/show_avatar (boolean), updated_at (timestamptz) | Public profile fields (1:1 with app_user) and per-field privacy visibility flags (FR-001, FR-012, FR-016). |
| report | PK id (uuid), FK reporter_id (uuid), FK post_id (uuid?), FK message_id (uuid?), FK reported_user_id (uuid?), ai_output_type (text?), ai_output_ref (text?), reason (text), FK moderation_item_id (uuid?), created_at (timestamptz) | User reports targeting a post, message, user, or AI output; enforces one report per user per target (FR-041, FR-102). |
| reputation_threshold | PK id (uuid), kind (text: level/privilege), code (text), label (text), min_points (integer), FK updated_by (uuid), updated_at (timestamptz) | Configurable point thresholds for reputation levels and unlockable privileges (FR-088, FR-089, FR-094). |
| session_participant | PK/FK session_id (uuid), PK/FK user_id (uuid), rsvp (text?), joined_at (timestamptz?), goal_text (text?), checkin_outcome (text?) | Records member RSVPs, session attendance timestamps, optional session goals, and check-in outcomes (FR-062, FR-064, FR-065). |
| stored_file | PK id (uuid), FK owner_id (uuid), FK post_id (uuid?), storage_path (text UQ), original_name (text), mime_type (text), size_bytes (integer \<=26214400), sha256 (char(64)), created_at (timestamptz) | Metadata and SHA-256 checksum for files in private Supabase Storage (resources, attachments, avatars, mentor credentials) (FR-044, FR-047, NFR-18). |
| study_group | PK id (uuid), FK community_id (uuid), name (text), description (text?), join_type (text: open/approval), visibility (text: public/private), member_limit (smallint 2-100?), status (text), created_at/updated_at (timestamptz) | Course study group with unique name per community, join policy, privacy, and member cap (FR-053 to FR-055, FR-060, FR-116). |
| study_session | PK id (uuid), FK group_id (uuid), FK organiser_id (uuid), title (text), starts_at (timestamptz), duration_minutes (smallint 15-480), status (text), room_name (text UQ), summary (text?), summary_generated_at (timestamptz?), created_at/updated_at (timestamptz) | Scheduled group study session with Jitsi room identifier and optional AI-generated chat summary (FR-061 to FR-063, FR-066). |
| user_block | PK/FK blocker_id (uuid), PK/FK blocked_id (uuid), created_at (timestamptz) | Records user-to-user blocks enforced on real-time and direct messaging (FR-083, FR-103). |
| user_session | PK id (uuid), FK user_id (uuid), created_at (timestamptz), last_activity_at (timestamptz), expires_at (timestamptz), revoked_at (timestamptz?), revoked_reason (text?) | Active login sessions (Better Auth session records) behind the session cookie; enforces 30-minute inactivity timeout and immediate revocation (FR-008, FR-108, NFR-15). |

**Table 5.4: Exported Internal Service Functions (Procedural Modules)**

| **Subsystem** | **Function and Parameters** | **Purpose** |
|---|---|---|
| SS-1: Identity & Access | authenticate(sessionCookie), requireRole(role), setAccountStatus(userId, status), revokeSessions(userId), changeRole(userId, role) | Middleware and account-lifecycle functions invoked on protected requests and admin actions. |
| SS-2: Communities & Q&A | setContentStatus(type, id, status), listCommunityContent(communityId) | Applies moderation decisions to posts and feeds community overview pages. |
| SS-3: Resources | storeFile(ownerId, postId, file), createSignedLink(fileId, userId), setContentStatus(type, id, status) | Validates and streams files to Supabase Storage, generates short-lived member download URLs, and updates status. |
| SS-4: Study Groups & Sessions | createSession(groupId, details), getRoomLink(sessionId, userId), recordCheckin(sessionId, userId, checkin) | Schedules sessions, gives Jitsi room links to members only, and records goals, check-ins, and attendance. |
| SS-5: Peer Mentorship | searchMentors(filters), respondToRequest(requestId, mentorId, decision), expireRequests() | Ranks verified mentors, records mentor decisions, and expires requests after 72 hours. |
| SS-6: Search & AI | indexContent(type, id), setVisibility(type, id, flag), extractTasks(groupId), summariseChat(sessionId), classify(text), reserveAiUse(userId) | Updates pgvector embeddings, runs Gemini tasks with PII stripping, enforces the 50/day quota, and screens text for SS-9. |
| SS-7: Chat & Notifications | notify(userId, type, ref), openConversation(userA, userB), disconnectSession(sessionId) | Dispatches preference-filtered notifications, opens mentorship DM rooms, and closes revoked sockets. |
| SS-8: Reputation | recordContribution(eventType, sourceType, sourceId, beneficiaryId, actorId), reverseContribution(sourceType, sourceId), hasPrivilege(userId, privilege), getMentorRating(mentorId) | Awards or reverses points atomically, checks privilege thresholds, and computes mentor rating summaries at query time. |
| SS-9: Moderation & Admin | submitForScreening(type, id), setContentStatus(type, id, status), isBlocked(userA, userB) | Queues asynchronous screening jobs, coordinates removals/approvals, and checks sender blocks. |

**Table 5.5: API Route Groups and Real-Time Functionality**

| **Route Group** | **Subsystem** | **Functionality** |
|---|---|---|
| Authentication | SS-1 | Registration, email verification, login, logout, and password reset (public routes). |
| User Profiles | SS-1 | Profile, privacy, course selection, mentor expertise and availability, and account deletion requests. |
| Communities and Q&A | SS-2 | Community search, membership, community requests, questions, answers, comments, votes, and accepted answers. |
| Resources | SS-3 | Two-step resource upload, listing by collection, preview, and authenticated download. |
| Study Groups and Sessions | SS-4 | Groups, membership, goals and tasks, session scheduling, room links, and check-ins. |
| Mentorship | SS-5 | Mentor search, mentorship requests and responses, ratings, and verification requests. |
| Search and AI | SS-6 | Semantic search with keyword fallback, summaries, similar-question checks, and AI output reports. |
| Messaging and Notifications | SS-7 | Conversation history, unread state, notification list, and notification preferences. |
| Reputation | SS-8 | Reputation and contribution history; Administrator point rules and thresholds. |
| Moderation and Administration | SS-9 | Reports, blocks, appeals; Administrator moderation queue, user management, mentor verification, and audit log. |

All routes use REST over HTTPS with JSON and the Better Auth session cookie, except the public authentication routes. A Socket.IO channel, authenticated with the same session, delivers new and withdrawn messages, notifications, and presence updates in real time, and supports idempotent message resend after reconnection (FR-077 to FR-084). Exact endpoint paths and payloads are maintained in the repository API documentation (NFR-48).

# 6. User Interface Design

EduConnect provides a single responsive, mobile-first web client usable from 360 px mobile viewports to desktop browsers. All pages share a consistent navigation layout scoped to the active user role (Visitor, Student, Peer Mentor, or Administrator), while study-session audio and video are embedded through Jitsi Meet. Table 6.1 summarises the primary interface views and their role coverage.

To support predictable user workflows, the interface displays progress indicators during asynchronous requests and file uploads, clear confirmation messages for completed actions, and plain-language inline or banner error messages without technical stack details. AI-generated summaries, tags, and extracted tasks are visibly labelled and allow users to edit or reject suggestions, while registration, login, and Q&A flows satisfy WCAG 2.1 AA contrast and keyboard operability requirements.

**Table 6.1: User Interface Views and Role Access**

| **View** | **User Roles** | **Primary Features Covered** |
|---|---|---|
| Public Pages | Visitor | Registration, email verification, login, and password reset. |
| Learning Workspace | Student, Peer Mentor | Onboarding, profile and privacy settings, course communities, Q&A, semantic search, resource library, study groups, notifications, and chat. |
| Mentorship Views | Student, Peer Mentor | Mentor search, mentorship requests, and ratings (Students); expertise, availability, verification submission, and request responses (Peer Mentors). |
| Session Room | Group Members | Study session workspace with text chat, optional goals/check-ins, and embedded Jitsi Meet audio/video. |
| Administrator Area | Administrator | Moderation queue, removal appeals, mentor verification review, user/role/community management, point rules, and audit logs. |

## 6.1 Screen Images

This section shows the screens of each view in Table 6.1. The screen images are high-fidelity designs from the project’s Figma file. All names, courses, and figures shown on them are sample data. Yellow “TBD” boxes are design notes and are not part of the interface; where a note differs from this document, the document applies.

### 6.1.1 Public pages

A visitor can register and log in. These pages have no main navigation; the header and footer link to login, registration, the Terms of Use, the Privacy Policy, and the community guidelines.

![Figure 6.1: S-02 Register, desktop](../design/screens/S-02_Register_Desktop_Default.png)

**Figure 6.1: S-02 Register, desktop**

![Figure 6.2: S-02 Register, mobile](../design/screens/S-02_Register_Mobile_Default.png)

**Figure 6.2: S-02 Register, mobile**

![Figure 6.3: S-05 Log in, mobile](../design/screens/S-05_Log-in_Mobile_Default.png)

**Figure 6.3: S-05 Log in, mobile**

### 6.1.2 Learning workspace

Students and Peer Mentors work in one layout: a top bar with search and a notification indicator, and a main navigation that is a sidebar on desktop and a bottom bar with a menu on mobile.

![Figure 6.4: S-14 Home, desktop](../design/screens/S-14_Home_Desktop_Default.png)

**Figure 6.4: S-14 Home, desktop**

![Figure 6.5: S-17 Browse communities, desktop](../design/screens/S-17_Browse-communities_Desktop_Default.png)

**Figure 6.5: S-17 Browse communities, desktop**

![Figure 6.6: S-18 Community home, desktop](../design/screens/S-18_Community-home_Desktop_Default.png)

**Figure 6.6: S-18 Community home, desktop**

![Figure 6.7: S-15 Search results, desktop](../design/screens/S-15_Search-results_Desktop_Default.png)

**Figure 6.7: S-15 Search results, desktop**

![Figure 6.8: S-21 Ask question, desktop](../design/screens/S-21_Ask-question_Desktop_Default.png)

**Figure 6.8: S-21 Ask question, desktop**

![Figure 6.9: S-22 Question thread, desktop](../design/screens/S-22_Question-thread_Desktop_Default.png)

**Figure 6.9: S-22 Question thread, desktop**

![Figure 6.10: S-30 Goals and tasks, desktop](../design/screens/S-30_Goals-and-tasks_Desktop_Default.png)

**Figure 6.10: S-30 Goals and tasks, desktop**

![Figure 6.11: S-40 Messages, desktop](../design/screens/S-40_Messages_Desktop_Default.png)

**Figure 6.11: S-40 Messages, desktop**

![Figure 6.12: S-14 Home, mobile](../design/screens/S-14_Home_Mobile_Default.png)

**Figure 6.12: S-14 Home, mobile**

![Figure 6.13: S-16 No results, mobile, empty state](../design/screens/S-16_No-results_Mobile_Empty.png)

**Figure 6.13: S-16 No results, mobile, empty state**

![Figure 6.14: S-21 Ask question, mobile](../design/screens/S-21_Ask-question_Mobile_Default.png)

**Figure 6.14: S-21 Ask question, mobile**

![Figure 6.15: S-22 Question thread, mobile](../design/screens/S-22_Question-thread_Mobile_Default.png)

**Figure 6.15: S-22 Question thread, mobile**

![Figure 6.16: S-23 Held for review, mobile, held state](../design/screens/S-23_Held-for-review_Mobile_Held.png)

**Figure 6.16: S-23 Held for review, mobile, held state**

![Figure 6.17: S-25 Upload resource, mobile](../design/screens/S-25_Upload-resource_Mobile_Default.png)

**Figure 6.17: S-25 Upload resource, mobile**

![Figure 6.18: S-32 Schedule session, mobile](../design/screens/S-32_Schedule-session_Mobile_Default.png)

**Figure 6.18: S-32 Schedule session, mobile**

![Figure 6.19: S-42 Reputation and privileges, mobile](../design/screens/S-42_Reputation-and-privileges_Mobile_Default.png)

**Figure 6.19: S-42 Reputation and privileges, mobile**

![Figure 6.20: S-43 Report content, mobile, report state](../design/screens/S-43_Report-Block-Appeal_Mobile_Report.png)

**Figure 6.20: S-43 Report content, mobile, report state**

### 6.1.3 Mentorship views

Students search for verified Peer Mentors and send requests; Peer Mentors answer requests and keep their availability and expertise up to date.

![Figure 6.21: S-35 Find mentors, desktop](../design/screens/S-35_Find-mentors_Desktop_Default.png)

**Figure 6.21: S-35 Find mentors, desktop**

![Figure 6.22: S-39 Mentor hub, desktop](../design/screens/S-39_Mentor-hub_Desktop_Default.png)

**Figure 6.22: S-39 Mentor hub, desktop**

![Figure 6.23: S-35 Find mentors, mobile](../design/screens/S-35_Find-mentors_Mobile_Default.png)

**Figure 6.23: S-35 Find mentors, mobile**

![Figure 6.24: S-37 Request mentorship, mobile](../design/screens/S-37_Request-mentorship_Mobile_Default.png)

**Figure 6.24: S-37 Request mentorship, mobile**

### 6.1.4 Session room

Group members study together with embedded Jitsi Meet voice and video, text chat, and an optional session goal.

![Figure 6.25: S-33 Session room, desktop](../design/screens/S-33_Session-room_Desktop_Default.png)

**Figure 6.25: S-33 Session room, desktop**

![Figure 6.26: S-33 Session room, mobile](../design/screens/S-33_Session-room_Mobile_Default.png)

**Figure 6.26: S-33 Session room, mobile**

### 6.1.5 Administrator area

Administrators use a separate area with its own header and navigation.

![Figure 6.27: S-45 Moderation queue, desktop](../design/screens/S-45_Moderation-queue_Desktop_Default.png)

**Figure 6.27: S-45 Moderation queue, desktop**

![Figure 6.28: S-46 Mentor verification, desktop](../design/screens/S-46_Mentor-verification_Desktop_Default.png)

**Figure 6.28: S-46 Mentor verification, desktop**

![Figure 6.29: S-47 Users and communities, desktop](../design/screens/S-47_Users-and-communities_Desktop_Default.png)

**Figure 6.29: S-47 Users and communities, desktop**

## 6.2 Screen Objects and Actions

Each table below describes one screen of Section 6.1: its objects, the actions a user can take, the response of the system, and the related SRS requirements.

### 6.2.1 Public pages

**Table 6.2: S-02 Register (UC-01)**

| **Item** | **Description** |
|---|---|
| Objects | Name, email, and password fields; password strength indicator; role choice (Student or Peer Mentor); acceptance checkbox; Create account button. |
| User actions | Enter details, choose a role, accept the terms, create the account, or go to login. |
| System response | Each invalid input gets a field-level message. A valid form creates an inactive account and sends a verification link by email. |
| Requirements | FR-001 to FR-003, FR-010; NFR-14, NFR-35 |

**Table 6.3: S-05 Log in (UC-01)**

| **Item** | **Description** |
|---|---|
| Objects | Email and password fields, show or hide password control, Forgot password link, Log in button, link to registration. |
| User actions | Enter credentials and log in, reset a forgotten password, or go to registration. |
| System response | Success opens Home. A failed attempt shows one generic message that does not say which field was wrong; after 5 consecutive failures login is blocked for 15 minutes. A suspended account is shown a suspension message. |
| Requirements | FR-005 to FR-009; NFR-15 |

### 6.2.2 Learning workspace

**Table 6.4: S-14 Home (UC-03)**

| **Item** | **Description** |
|---|---|
| Objects | Search box, course chips, unanswered questions, upcoming session card, suggested mentor, and suggested study group. |
| User actions | Search, open a course or question, join a session, request mentorship, or ask to join a group. |
| System response | Lists show only the courses of the user. Each card opens the related page. |
| Requirements | FR-020, FR-032, FR-036, FR-086 |

**Table 6.5: S-17 Browse communities (UC-02)**

| **Item** | **Description** |
|---|---|
| Objects | Search field for course name or code; community cards with member and question counts; Join or Open button; link to request a community. |
| User actions | Search, join or open a community, or request a missing one. |
| System response | Joining adds the course to My Courses. A request is sent to Administrators. |
| Requirements | FR-018 to FR-020, FR-023 |

**Table 6.6: S-18 Community home (UC-02)**

| **Item** | **Description** |
|---|---|
| Objects | Community title and membership, Leave community button, Ask a question button, tabs for Q&A, resources, and groups, link to mentors, question cards. |
| User actions | Ask a question, switch tabs, open a question, or leave the community. |
| System response | Only members can post. Leaving asks for confirmation and keeps earlier content. |
| Requirements | FR-019, FR-021, FR-022 |

**Table 6.7: S-15 Search results (UC-03)**

| **Item** | **Description** |
|---|---|
| Objects | Search field, course and type filters, Summarise results button, result cards for questions, resources, and groups, page controls. |
| User actions | Refine the query, filter, open or download a result, or ask for a summary. |
| System response | Results are ranked by meaning and exclude held and removed content. A summary is labelled as AI-generated and links to its sources. |
| Requirements | FR-032, FR-034, FR-035, FR-039, FR-040, FR-050 |

**Table 6.8: S-16 No results (UC-03)**

| **Item** | **Description** |
|---|---|
| Objects | Empty-state message, Ask this as a question button, peers who may know, and study groups. |
| User actions | Post the query as a question, request mentorship, or ask to join a group. |
| System response | When nothing relevant is found, people and groups for the course are suggested. |
| Requirements | FR-032, FR-036 |

**Table 6.9: S-21 Ask question (UC-03)**

| **Item** | **Description** |
|---|---|
| Objects | Guidelines link, title and description editor, attachment area, AI-suggested tags, similar threads, Post question and Cancel buttons. |
| User actions | Write the question, attach files, edit tags, open a similar thread, post, or cancel. |
| System response | Similar answered threads appear while typing and the draft is saved. A posted question is screened before it is shown. |
| Requirements | FR-025, FR-031, FR-033, FR-038, FR-044, FR-106 |

**Table 6.10: S-22 Question thread (UC-03)**

| **Item** | **Description** |
|---|---|
| Objects | Question, answers with vote score, accepted and mentor-verified badges, comments, AI-generated summary with source links, answer editor, Report buttons. |
| User actions | Vote an answer up or down (or change or remove the vote), accept an answer, comment, answer, correct or report the summary, or report a post. |
| System response | Votes update at once; members cannot vote on their own posts. A new answer is screened, and the question author is notified. |
| Requirements | FR-026 to FR-029, FR-031, FR-034, FR-035, FR-041, FR-102, FR-117 |

**Table 6.11: S-23 Held for review (UC-03)**

| **Item** | **Description** |
|---|---|
| Objects | Held-for-review banner and badge, the held post, Edit and Delete buttons, guidelines link. |
| User actions | Edit or delete the post, or read the guidelines. |
| System response | Only the author sees a held post until an Administrator decides; the author is then notified. |
| Requirements | FR-030, FR-031, FR-097, FR-100 |

**Table 6.12: S-25 Upload resource (UC-04)**

| **Item** | **Description** |
|---|---|
| Objects | File area with accepted types and size limit, title, topic, description, and image alternative text fields, Publish resource button. |
| User actions | Choose a file, enter its details, and publish. |
| System response | A progress bar is shown. A wrong type or a file over 25 MB shows an error; a failed upload can be retried without re-entering details. A similar file raises a warning. The resource is screened before publication. |
| Requirements | FR-043 to FR-047, FR-052 |

**Table 6.13: S-30 Goals and tasks (UC-05)**

| **Item** | **Description** |
|---|---|
| Objects | Group tabs, Add goal button, goal progress bar, task list with due dates and an overdue badge, AI-extracted task suggestion. |
| User actions | Add a goal, tick tasks, and add or dismiss an extracted task. |
| System response | Progress updates for all members. Extracted tasks are labelled and added only when a member accepts them. |
| Requirements | FR-057 to FR-059, FR-035 |

**Table 6.14: S-32 Schedule session (UC-05)**

| **Item** | **Description** |
|---|---|
| Objects | Title, date and start time, and duration fields; Schedule session and Cancel buttons. |
| User actions | Enter the session details and schedule it. |
| System response | A start time in the past is rejected. Group members are invited and can respond. |
| Requirements | FR-061, FR-062 |

**Table 6.15: S-40 Messages (UC-07)**

| **Item** | **Description** |
|---|---|
| Objects | Conversation search; lists of direct messages, course channels, and study groups with unread counts and presence; message thread and input. |
| User actions | Open a conversation, read earlier messages, and send a message. |
| System response | Messages are delivered in real time and marked sent or read. Unsent messages can be resent after a lost connection. |
| Requirements | FR-077 to FR-083 |

**Table 6.16: S-42 Reputation and privileges (UC-08)**

| **Item** | **Description** |
|---|---|
| Objects | Reputation level, points, progress bar, and privilege list marked locked or unlocked. |
| User actions | Review points and what is needed for the next privilege. |
| System response | A privilege unlocks when its threshold is reached and is refused below it. |
| Requirements | FR-087 to FR-089 |

**Table 6.17: S-43 Report content (UC-09)**

| **Item** | **Description** |
|---|---|
| Objects | Report sheet with reason choices, optional details field, Send report and Cancel buttons. |
| User actions | Choose a reason, add details, and send the report. |
| System response | One report per user per item is accepted and added to the moderation queue. |
| Requirements | FR-102, FR-097 |

### 6.2.3 Mentorship views

**Table 6.18: S-35 Find mentors (UC-06)**

| **Item** | **Description** |
|---|---|
| Objects | Course, topic, and availability filters; ranked mentor cards with verification badge, rating, and availability; Request mentorship button. |
| User actions | Filter mentors, open one, or request mentorship. |
| System response | Only verified mentors are listed, ranked by match. The button is disabled when a mentor has no free slot. |
| Requirements | FR-067 to FR-069, FR-093 |

**Table 6.19: S-37 Request mentorship (UC-06)**

| **Item** | **Description** |
|---|---|
| Objects | Request sheet with course, topic, and message fields; Send request and Cancel buttons. |
| User actions | Describe the help needed and send the request. |
| System response | The mentor is notified. A second pending request to the same mentor for the same course is rejected, and a request with no answer expires after 72 hours. |
| Requirements | FR-070 to FR-072, FR-074 |

**Table 6.20: S-39 Mentor hub (UC-06)**

| **Item** | **Description** |
|---|---|
| Objects | Incoming request card with time left, Accept and Decline buttons, weekly availability grid, expertise tags, Save changes button. |
| User actions | Accept or decline requests and edit availability and expertise. |
| System response | The student is notified of the decision; acceptance opens a conversation. |
| Requirements | FR-014, FR-071 to FR-073, FR-076 |

### 6.2.4 Session room

**Table 6.21: S-33 Session room (UC-05)**

| **Item** | **Description** |
|---|---|
| Objects | Connection status, video area, audio-only and chat-only switches, Leave session button, session goal field, chat panel. |
| User actions | Join, change participation mode, set a goal, chat, and leave. |
| System response | Attendance is recorded. If the connection is poor or the video service fails, members can continue with audio only or chat. |
| Requirements | FR-063 to FR-066; NFR-8, NFR-12 |

### 6.2.5 Administrator area

**Table 6.22: S-45 Moderation queue (UC-09)**

| **Item** | **Description** |
|---|---|
| Objects | Pending and appeals tabs, flagged item cards, item review panel with the AI flag and reason, Approve, Remove, and Dismiss report buttons, keyboard shortcuts. |
| User actions | Review an item and approve, remove, or dismiss it; handle appeals. |
| System response | A removal requires a reason. The author is notified and the decision is logged. |
| Requirements | FR-097 to FR-101, FR-104 |

**Table 6.23: S-46 Mentor verification (UC-10)**

| **Item** | **Description** |
|---|---|
| Objects | List of verification requests with courses, age, status, and Review button. |
| User actions | Open a request and approve it, reject it, or ask for more information. |
| System response | The applicant is notified and the action is recorded in the audit log. |
| Requirements | FR-110, FR-111, FR-114 |

**Table 6.24: S-47 Users and communities (UC-10)**

| **Item** | **Description** |
|---|---|
| Objects | Users and communities tabs, user search, user rows with status, Suspend, Reactivate, and Change role buttons. |
| User actions | Search users, suspend or reactivate an account, change a role, or manage communities. |
| System response | Suspension needs a reason and ends active sessions. An Administrator cannot suspend their own account or the last Administrator account. |
| Requirements | FR-024, FR-107 to FR-109, FR-113, FR-114 |
