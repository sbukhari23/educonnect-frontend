> **Reference copy.** Markdown conversion of the EduConnect Software Requirements Specification v1.0 (`Educonnect_SRS.docx`, 2026-12-08). The Word file is the official version; if they differ, the Word file wins. Screen figures point to `docs/design/screens/`. Read sections with grep or line ranges; do not load the whole file.

**National University of Sciences & Technology (NUST)**

School of Electrical Engineering and Computer Science (SEECS)

Department of Computing

Final Year Project

**Software Requirements Specification**

For

**EduConnect: Collaborative Learning & Tutor Marketplace Platform**

Version 1.0

**Team Members**

Hassan Shahid (464485)

Syed Muneeb Ur Rehman Bukhari (465315)

Advisor: Dr. Bilal Ali

Co-Advisor: Naema Asif

Bachelor of Engineering in Software Engineering (2023–2027)

December 2026

## Contents

- [1. Introduction](#1-introduction)
  - [1.1 Purpose](#11-purpose)
  - [1.2 Document Conventions](#12-document-conventions)
  - [1.3 Intended Audience and Reading Suggestions](#13-intended-audience-and-reading-suggestions)
  - [1.4 Product Scope](#14-product-scope)
  - [1.5 References](#15-references)
- [2. Overall Description](#2-overall-description)
  - [2.1 Product Perspective](#21-product-perspective)
  - [2.2 Product Functions](#22-product-functions)
  - [2.3 User Classes and Characteristics](#23-user-classes-and-characteristics)
  - [2.4 Operating Environment](#24-operating-environment)
  - [2.5 Design and Implementation Constraints](#25-design-and-implementation-constraints)
  - [2.6 User Documentation](#26-user-documentation)
  - [2.7 Assumptions and Dependencies](#27-assumptions-and-dependencies)
- [3. External Interface Requirements](#3-external-interface-requirements)
  - [3.1 User Interfaces](#31-user-interfaces)
  - [3.2 Hardware Interfaces](#32-hardware-interfaces)
  - [3.3 Software Interfaces](#33-software-interfaces)
  - [3.4 Communications Interfaces](#34-communications-interfaces)
- [4. System Features](#4-system-features)
  - [4.1 User Authentication and Profile Management](#41-user-authentication-and-profile-management)
  - [4.2 Course Communities](#42-course-communities)
  - [4.3 Academic Q&A and AI-Assisted Research](#43-academic-qa-and-ai-assisted-research)
  - [4.4 Resource Management](#44-resource-management)
  - [4.5 Study Groups and Sessions](#45-study-groups-and-sessions)
  - [4.6 Peer Mentorship](#46-peer-mentorship)
  - [4.7 Real-Time Communication](#47-real-time-communication)
  - [4.8 Reputation and Gamification](#48-reputation-and-gamification)
  - [4.9 Content Moderation and Reporting](#49-content-moderation-and-reporting)
  - [4.10 Administration and User Management](#410-administration-and-user-management)
- [5. Other Nonfunctional Requirements](#5-other-nonfunctional-requirements)
  - [5.1 Performance Requirements](#51-performance-requirements)
  - [5.2 Safety Requirements](#52-safety-requirements)
  - [5.3 Security Requirements](#53-security-requirements)
  - [5.4 Software Quality Attributes](#54-software-quality-attributes)
  - [5.5 Business Rules](#55-business-rules)
- [6. Other Requirements](#6-other-requirements)
  - [6.1 Database Requirements](#61-database-requirements)
  - [6.2 Legal and Licensing Requirements](#62-legal-and-licensing-requirements)
  - [6.3 Internationalisation](#63-internationalisation)
  - [6.4 Reuse Objectives](#64-reuse-objectives)
- [Appendix A: Glossary](#appendix-a-glossary)
- [Appendix B: To Be Determined List](#appendix-b-to-be-determined-list)
- [Appendix C: Requirements Traceability Matrix](#appendix-c-requirements-traceability-matrix)

**Revision History**

| | | | |
|---|---|---|---|
| **Name** | **Date** | **Reason For Changes** | **Version** |
| Hassan Shahid, Syed Muneeb Ur Rehman Bukhari | 23 Nov 2026 | Initial draft | 0.1 |
| Hassan Shahid, Syed Muneeb Ur Rehman Bukhari | 8 Dec 2026 | Review against the FYP guidelines: cover page and revision history, TBD-1 to TBD-8 resolved, FR-116 and FR-117 added, NFR priorities, UML diagrams redrawn, user interface mock-ups (Section 3.1) | 0.2 |
| Hassan Shahid, Syed Muneeb Ur Rehman Bukhari | 9 Dec 2026 | MVP requirements aligned with the backend design: answer voting, accepted file types, closed questions, authentication library (EIR-16) | 0.3 |
| Hassan Shahid, Syed Muneeb Ur Rehman Bukhari | 12 Dec 2026 | Requirements traceability matrix (Appendix C); final version for the mid defence | 1.0 |

# 1. Introduction

## 1.1 Purpose

This Software Requirements Specification (SRS) defines the requirements of EduConnect, version 1.0 (first release), a web-based collaborative learning platform for university students. It follows the structure recommended by IEEE Std 29148-2018 \[1\] and refines the approved Final Year Project proposal \[2\]. It is the agreed basis for the design, implementation, and testing of the system.

The SRS covers the whole EduConnect system: the web client used by Visitors, Students, Peer Mentors, and Administrators; the server application with its database and file storage; and the supporting AI services and third-party voice and video used in study sessions.

## 1.2 Document Conventions

**Formatting.** Sections and subsections are numbered decimally. The word "shall" marks a mandatory requirement. Requirement IDs are unique and are cited in parentheses, for example (FR-032), and each ID appears in the form shown in Table 1.

**Table 1: Identifier formats**

| **ID format** | **Meaning** | **Defined in** |
|---|---|---|
| **FR-nnn** | Functional requirement, numbered from FR-001 to FR-117 | Section 4 (4.X.3) |
| **UC-nn** | Use case, UC-01 to UC-10, in feature order | Section 4 (4.X.2) |
| **EIR-n** | External interface requirement, EIR-1 to EIR-21 | Section 3 |
| **NFR-n** | Nonfunctional requirement, numbered continuously from NFR-1 to NFR-51 | Sections 5 and 6 |
| **BR-n** | Business rule, BR-1 to BR-10 | Section 5.5 |
| **TBD-n** | Open decision, TBD-1 to TBD-10 | Appendix B |

**Priority levels.** High means essential to the core system or required by other features; Medium means important but not required for core operation. Each feature in Section 4 has one priority that applies to all its functional requirements; the quality attributes in Section 5.4 carry their own priority.

**TBD notation.** A value or decision not yet settled is marked \[TBD-n\]. Appendix B lists every TBD item with its resolution or the current assumption. The tag \[Inferred\] marks a requirement that is not stated in the proposal but is necessary for the system to work (FR-106).

## 1.3 Intended Audience and Reading Suggestions

This SRS is written for three groups of readers:

- **Project team (developers):** implement and integrate the features and need Sections 4 to 6 in full.

- **Testers:** derive test cases from the functional requirements, use cases, and measurable nonfunctional targets.

- **Supervisors and evaluators:** check that the scope, priorities, and requirements match the approved proposal.

**Table 2: Organisation of this document**

| **Section** | **Content** |
|---|---|
| **1 Introduction** | Purpose, conventions, audience, product scope, and references. |
| **2 Overall Description** | Product perspective, user classes, operating environment, constraints, and assumptions. |
| **3 External Interface Requirements** | User, software, and communications interfaces (EIR-1 to EIR-21). |
| **4 System Features** | The ten system features, each with description and priority, stimulus/response sequences, a use case, and functional requirements. |
| **5 Other Nonfunctional Requirements** | Performance, safety, security, and quality attribute requirements (NFR-1 to NFR-25) and the business rules (BR-1 to BR-10). |
| **6 Other Requirements** | Database, legal and licensing, internationalisation, and reuse requirements (NFR-26 to NFR-51). |
| **Appendices A to C** | Glossary of terms; list of decisions and open items (TBD-1 to TBD-10); requirements traceability matrix. |

**Suggested reading order.** All readers should start with Section 1.4, Section 2, and the feature overview and use case diagram at the start of Section 4. Developers then read Sections 3 to 6. Testers read the requirements in 4.X.3 together with the use cases, then Sections 5 and 6 and Appendix B. Supervisors and evaluators read the descriptions in 4.X.1, Section 5.5, and Appendix B.

## 1.4 Product Scope

**Purpose.** Students currently look for academic help across classmates, messaging groups, forums, and tutoring services. EduConnect brings this peer support into one platform organised around university courses, so that students can ask and answer questions, share resources, study together, and find free guidance from Peer Mentors \[2\].

**Objectives and benefits.** EduConnect aims to:

- make existing answers and resources quick to find through AI-assisted search;

- support collaboration and accountability through study groups, sessions, and goals;

- connect students, especially first-year students, with verified Peer Mentors;

- reward meaningful contributions with reputation, while keeping essential content free;

- keep participation safe through AI-assisted moderation with human final decisions.

**In scope.** A web application, usable on desktop and mobile browsers with an English interface, that provides the ten features of Section 4: authentication and profiles, course communities, Q&A with AI-assisted research, resource management, study groups and sessions, peer mentorship, real-time communication, reputation and gamification, content moderation and reporting, and administration and user management.

**Out of scope.** The following are not part of this release:

- paid tutoring, payments, and fees; mentorship is free (BR-5);

- AI-generated solutions to graded assignments, and AI making final decisions (FR-037, FR-098);

- native mobile applications and integration with university systems, which the proposal lists as future extensions \[2\];

- additional interface languages and right-to-left layouts (NFR-43, NFR-46).

## 1.5 References

The sources below are cited in this SRS. Items \[3\] to \[9\] support the requirements named after each entry; Table 9 lists the interface documentation.

\[1\] ISO/IEC/IEEE, "Systems and software engineering—Life cycle processes—Requirements engineering," IEEE Std 29148-2018, Nov. 2018.

\[2\] H. Shahid and S. M. U. R. Bukhari, "EduConnect: Collaborative Learning & Tutor Marketplace Platform," Final Year Design Project Proposal, School of Electrical Engineering and Computer Sciences, National Univ. of Sciences and Technology, Islamabad, Pakistan, 2026.

\[3\] W3C, "Web Content Accessibility Guidelines (WCAG) 2.1," W3C Recommendation, Jun. 2018. \[Online\]. Available: https://www.w3.org/TR/WCAG21/ (NFR-24).

\[4\] OWASP Foundation, "OWASP Zed Attack Proxy (ZAP)." \[Online\]. Available: https://www.zaproxy.org/ (NFR-17).

\[5\] T. Dierks and E. Rescorla, "The Transport Layer Security (TLS) Protocol Version 1.2," IETF RFC 5246, Aug. 2008 (NFR-13).

\[6\] N. Provos and D. Mazières, "A future-adaptable password scheme," in Proc. USENIX Annu. Tech. Conf., Monterey, CA, USA, Jun. 1999, pp. 81–91 (NFR-14).

\[7\] A. Biryukov, D. Dinu, D. Khovratovich, and S. Josefsson, "Argon2 memory-hard function for password hashing and proof-of-work applications," IETF RFC 9106, Sep. 2021 (NFR-14).

\[8\] J. Brooke, "SUS: A 'quick and dirty' usability scale," in Usability Evaluation in Industry, P. W. Jordan et al., Eds. London, U.K.: Taylor & Francis, 1996, pp. 189–194 (NFR-23).

\[9\] W3C, "WebRTC 1.0: Real-time communication between browsers," W3C Recommendation, Jan. 2021. \[Online\]. Available: https://www.w3.org/TR/webrtc/ (media transport used by Jitsi Meet, FR-063).

# 2. Overall Description

## 2.1 Product Perspective

EduConnect is a new, self-contained web application. It does not replace or extend an existing system and needs no integration with university systems; accounts use an email address and password in this release, and verification of university student status is planned for a later release (TBD-1). Users reach it through a web browser, so nothing is installed on their devices.

The system follows this architecture: a Next.js, React, and TypeScript web client calls an Express.js REST API over HTTPS. The backend is a single modular application whose modules implement the features of Section 4 and which also provides real-time messaging through Socket.IO. All persistent data is held in one PostgreSQL database with the pgvector extension, and uploaded files are held in private Supabase Storage. The backend reaches three external services through a defined integration boundary: the Gemini API for AI-assisted search, summaries, tagging, and moderation; Resend for verification and password-reset emails; and Jitsi Meet for voice and video, to which the browser connects directly. Figure 2.1 shows these parts and their relationships. If an external service fails, login, Q&A, resources, and messaging remain available (NFR-12).

![Figure 2.1: Product context: components, data stores, and external services](media/srs-fig-2-1.png)

**Figure 2.1:** Product context: components, data stores, and external services

## 2.2 Product Functions

EduConnect provides the following major functions, grouped by purpose. Each is specified in the feature given in brackets.

- **Accounts and communities:** registration with email verification, login, role-based access, profiles and onboarding, and one community per course (4.1, 4.2).

- **Collaboration and support:** Q&A with voting and accepted or verified answers; AI-assisted semantic search, duplicate detection, summaries, and tagging; a resource library; study groups with goals, tasks, and scheduled sessions; and free peer mentorship (4.3 to 4.6).

- **Communication:** real-time messaging, presence, and in-app notifications (4.7).

- **Engagement:** points, reputation levels, privileges, and mentor ratings (4.8).

- **Safety and administration:** AI-assisted screening with human final decisions, reporting, blocking, and appeals; user and role management, mentor verification, and an audit log (4.9, 4.10).

Figure 2.2 relates these functions to the user classes. The full use case diagram is given in Figures 4.1 and 4.2.

![Figure 2.2: Overview of product functions by user class (details in Figures 4.1 and 4.2)](media/srs-fig-2-2.png)

**Figure 2.2:** Overview of product functions by user class (details in Figures 4.1 and 4.2)

## 2.3 User Classes and Characteristics

Table 3 lists the four user classes. Usage frequencies are expected values during the academic term.

**Table 3: User classes and characteristics**

| **User class** | **Expected use** | **Main functions** | **Technical skill** | **Access privileges** |
|---|---|---|---|---|
| **Student (primary)** | Frequent, most days | Ask, answer, and search; join communities; share resources; join study groups and sessions; find mentors; chat. | Basic: everyday web and mobile browsing | Authenticated; posts and uploads only in joined communities (BR-2); edits own content. |
| **Peer Mentor (secondary)** | Regular, weekly | All Student functions; publish expertise and availability; respond to mentorship requests; verify answers. | Basic | Student rights; listed in mentor search only when verified (BR-6); mentoring is free (BR-5). |
| **Administrator** | Regular, small number | Review the moderation queue; verify mentors; manage users, communities, and point rules; read the audit log. | Moderate: comfortable with admin pages | All administrator functions, enforced on the server (FR-115); cannot suspend own or last account (BR-8). |
| **Visitor** | Occasional, once | Register, log in, and reset a password. | Basic | Registration and login pages only; no access to content. |

Students are the most important class, since the platform exists to serve them, followed by Peer Mentors, who provide guidance. Administrators are few, but the platform cannot be operated safely without them. AI services are a supporting component, not a user class, and never make final decisions.

## 2.4 Operating Environment

**Table 4: Operating environment**

| **Aspect** | **Specification** |
|---|---|
| **Client devices** | Desktop, laptop, tablet, or smartphone, with layouts from 360 px width (NFR-24). No installation is needed. |
| **Operating systems** | Any operating system that runs a supported browser; no system-specific software is required. |
| **Browsers** | The latest two versions of Chrome, Edge, Firefox, and Safari, with JavaScript enabled (NFR-24). Voice and video need a browser that supports Jitsi Meet. |
| **Server environment** | Managed cloud services, with no self-hosted hardware: Vercel (web client), Render (backend), and Supabase (database and file storage). Free-tier services may sleep when idle, so the first request after a pause can be slow. |
| **Runtime and software** | Node.js runtime for the Express.js backend and the Next.js client, TypeScript, Socket.IO, and PostgreSQL with the pgvector extension. Exact versions are fixed during implementation and recorded under NFR-41. |
| **Capacity** | Designed for 200 concurrent and 2,000 registered users (NFR-6). |

## 2.5 Design and Implementation Constraints

- **Technology stack:** Next.js, React, and TypeScript for the client; Express.js for a single modular backend, with no microservices, message broker, or Redis. Background jobs run inside the backend, and each feature is a separate module (NFR-47).

- **Data:** PostgreSQL with pgvector is the only database, and files are kept in private Supabase Storage with a 25 MB limit per file (TBD-4, NFR-7; database rules in NFR-26 to NFR-34).

- **Communication:** HTTPS with TLS 1.2 or higher (NFR-13); a REST API for requests and Socket.IO for real-time messages; token-based sessions backed by session records in the database (FR-008, NFR-15).

- **Security and privacy:** hashed passwords with bcrypt or Argon2 (NFR-14), server-side access control and validation (NFR-16, NFR-17), and only the minimum data sent to external AI providers (FR-042, NFR-19).

- **Third-party services:** Gemini API, Jitsi Meet, and Resend must be used within their terms and usage limits, with licences that allow academic use (NFR-40, NFR-42). AI requests are limited to 50 per user per day (BR-10).

- **AI policy:** AI output is labelled, never makes a final decision, and never produces solutions to graded assignments (FR-035, FR-037, FR-098).

- **Project:** a two-member team working to the schedule of the approved proposal (September 2026 to March 2027), using free-tier services and Git for version control. The interface is in English only in the first release (NFR-43).

## 2.6 User Documentation

**Table 5: Planned documentation**

| **Document** | **Audience** | **Content** | **Format** |
|---|---|---|---|
| **User guide** | Students and Peer Mentors | Registration, communities, Q&A and search, resources, study groups, mentors, and settings. | PDF with screenshots |
| **Administrator guide** | Administrators | Moderation queue, mentor verification, user and community management, point rules, and audit log. | PDF with screenshots |
| **In-app help** | All users | Guided onboarding (FR-015), community guidelines (FR-106), Terms of Use, and Privacy Policy (NFR-35, NFR-36). | Web pages in the application |
| **Technical documentation** | Developers and maintainers | API documentation (NFR-48), deployment notes, and the third-party component and licence list (NFR-41). | Markdown in the project repository |

## 2.7 Assumptions and Dependencies

**Table 6: Assumptions and dependencies**

| **Item** | **Assumption or dependency** | **Impact if it fails** |
|---|---|---|
| **Internet connection** | Users have a stable connection; targets assume about 10 Mbps (Section 5). | There is no offline mode. Users see a disconnected status and can resend unsent messages (FR-081). |
| **Compatible browser** | Users use a supported browser with JavaScript enabled. | Pages or video may not work correctly in other browsers. |
| **Administrator availability** | Administrators review flagged items and verification requests. | Held content stays hidden and mentors stay unverified until an Administrator decides (FR-097, FR-110). |
| **University affiliation check** | Not part of this release; student verification is planned later (TBD-1). | Registration is not limited to university students. |
| **AI service (Gemini)** | Provides search, summaries, tagging, and moderation. | Keyword search replaces semantic search (FR-040); screening stays pending and is retried (FR-105). |
| **Email service (Resend)** | Sends verification and password-reset emails. | Activation and password reset are delayed; the user can request the link again (FR-003, FR-009). |
| **Video service (Jitsi Meet)** | Provides voice and video in session rooms. | Sessions continue with text chat (FR-063). |
| **Storage, database, and hosting** | Supabase, Vercel, and Render stay available; backups are kept (NFR-11). | Uploads or the whole system become unavailable; data is restored from the latest backup. |

# 3. External Interface Requirements

Interface requirements are identified as EIR-n. Requirements that are specified in detail elsewhere are referenced rather than repeated.

## 3.1 User Interfaces

EduConnect has one user interface: a mobile-first, responsive web client that all user classes open in a browser. The backend, database, file storage, and external services have no user-facing interface, except that the voice and video screen of a study session is provided by Jitsi Meet and embedded in the session page.

**Table 7: User interface views**

| **View** | **Users** | **Content (feature)** |
|---|---|---|
| **Public pages** | Visitor | Registration, email verification, login, and password reset (4.1). |
| **Learning workspace** | Student, Peer Mentor | Onboarding, profile and privacy settings, course communities, Q&A and search, resource library, study groups, messages, notifications, reputation, and reporting, blocking, and appeals (4.1 to 4.5, 4.7 to 4.9). |
| **Mentorship views** | Student, Peer Mentor | Students: mentor search, requests, and ratings. Peer Mentors: expertise and availability, verification request, and responding to requests (4.6). |
| **Session room** | Group members | Session page with text chat and an embedded Jitsi Meet voice and video room (4.5, FR-063). |
| **Administrator area** | Administrator | Moderation queue and appeals, mentor verification, user, role, and community management, point rules, and audit log (4.9, 4.10). |

**Table 8: User interface requirements**

| **ID** | **Requirement** | **Traces to** |
|---|---|---|
| **EIR-1** | The web client shall show each user only the navigation and actions of their role, with Administrator functions in a separate area. This display is a convenience; the server enforces access. | FR-011, FR-115, NFR-16 |
| **EIR-2** | All pages shall use one consistent layout with a persistent main navigation to the user’s main areas and a visible notification indicator. On narrow screens the navigation shall collapse into a compact menu. | FR-086, NFR-50 |
| **EIR-3** | Main flows shall be usable from 360 px width to desktop without horizontal scrolling, in the browsers listed in Table 4. | NFR-24 |
| **EIR-4** | Forms, tables, notifications, and error messages shall be shared components used by all features. All interface text shall be in English and kept in a central resource file; times shall be shown in the user’s local time zone. | NFR-43, NFR-45, NFR-46, NFR-50 |
| **EIR-5** | The interface shall show progress while a request or upload is running, confirm each completed action, and ask for confirmation before a destructive action such as leaving a community or deleting a resource. | FR-019, FR-045, FR-051 |
| **EIR-6** | AI-generated summaries, tags, and extracted tasks shall be visibly labelled and shall let users correct or report them. Verified answers shall carry a verified badge. | FR-028, FR-035, FR-038, FR-041, FR-058 |
| **EIR-7** | Errors shall be shown in plain language without technical details: next to the invalid field for form input; as one generic message for a failed login; as a message with a retry option when an upload or a service fails; and as a disconnected status in chat. Messages shall come from the API’s consistent error format. | FR-002, FR-006, FR-040, FR-045, FR-081, NFR-12, NFR-48 |
| **EIR-8** | Registration, login, and Q&A shall meet WCAG 2.1 AA colour contrast and be operable by keyboard \[3\]. Other pages shall follow the same practice where practical; full WCAG conformance is not claimed for the first release. | NFR-24 |

The following mock-ups show the main screens of each view in Table 7 and cover use cases UC-01 to UC-10. The screen images are high-fidelity designs from the project’s Figma file. All names, courses, and figures shown on them are sample data. Yellow “TBD” boxes are design notes and are not part of the interface; where a note differs from this document, the document applies. Screen objects, actions, and system responses are described in the Software Design Specification.

### 3.1.1 Public pages

A visitor can register and log in. These pages have no main navigation; the header and footer link to login, registration, the Terms of Use, the Privacy Policy, and the community guidelines. Screens: S-02 Register (UC-01), S-05 Log in (UC-01).

![Figure 3.1: S-02 Register, desktop](../design/screens/S-02_Register_Desktop_Default.png)

**Figure 3.1: S-02 Register, desktop**

![Figure 3.2: S-02 Register, mobile](../design/screens/S-02_Register_Mobile_Default.png)

**Figure 3.2: S-02 Register, mobile**

![Figure 3.3: S-05 Log in, mobile](../design/screens/S-05_Log-in_Mobile_Default.png)

**Figure 3.3: S-05 Log in, mobile**

### 3.1.2 Learning workspace

Students and Peer Mentors work in one layout: a top bar with search and a notification indicator, and a main navigation that is a sidebar on desktop and a bottom bar with a menu on mobile. Screens: S-14 Home (UC-03), S-17 Browse communities (UC-02), S-18 Community home (UC-02), S-15 Search results (UC-03), S-16 No results (UC-03), S-21 Ask question (UC-03), S-22 Question thread (UC-03), S-23 Held for review (UC-03), S-25 Upload resource (UC-04), S-30 Goals and tasks (UC-05), S-32 Schedule session (UC-05), S-40 Messages (UC-07), S-42 Reputation and privileges (UC-08), S-43 Report content (UC-09).

![Figure 3.4: S-14 Home, desktop](../design/screens/S-14_Home_Desktop_Default.png)

**Figure 3.4: S-14 Home, desktop**

![Figure 3.5: S-17 Browse communities, desktop](../design/screens/S-17_Browse-communities_Desktop_Default.png)

**Figure 3.5: S-17 Browse communities, desktop**

![Figure 3.6: S-18 Community home, desktop](../design/screens/S-18_Community-home_Desktop_Default.png)

**Figure 3.6: S-18 Community home, desktop**

![Figure 3.7: S-15 Search results, desktop](../design/screens/S-15_Search-results_Desktop_Default.png)

**Figure 3.7: S-15 Search results, desktop**

![Figure 3.8: S-21 Ask question, desktop](../design/screens/S-21_Ask-question_Desktop_Default.png)

**Figure 3.8: S-21 Ask question, desktop**

![Figure 3.9: S-22 Question thread, desktop](../design/screens/S-22_Question-thread_Desktop_Default.png)

**Figure 3.9: S-22 Question thread, desktop**

![Figure 3.10: S-30 Goals and tasks, desktop](../design/screens/S-30_Goals-and-tasks_Desktop_Default.png)

**Figure 3.10: S-30 Goals and tasks, desktop**

![Figure 3.11: S-40 Messages, desktop](../design/screens/S-40_Messages_Desktop_Default.png)

**Figure 3.11: S-40 Messages, desktop**

![Figure 3.12: S-14 Home, mobile](../design/screens/S-14_Home_Mobile_Default.png)

**Figure 3.12: S-14 Home, mobile**

![Figure 3.13: S-16 No results, mobile, empty state](../design/screens/S-16_No-results_Mobile_Empty.png)

**Figure 3.13: S-16 No results, mobile, empty state**

![Figure 3.14: S-21 Ask question, mobile](../design/screens/S-21_Ask-question_Mobile_Default.png)

**Figure 3.14: S-21 Ask question, mobile**

![Figure 3.15: S-22 Question thread, mobile](../design/screens/S-22_Question-thread_Mobile_Default.png)

**Figure 3.15: S-22 Question thread, mobile**

![Figure 3.16: S-23 Held for review, mobile, held state](../design/screens/S-23_Held-for-review_Mobile_Held.png)

**Figure 3.16: S-23 Held for review, mobile, held state**

![Figure 3.17: S-25 Upload resource, mobile](../design/screens/S-25_Upload-resource_Mobile_Default.png)

**Figure 3.17: S-25 Upload resource, mobile**

![Figure 3.18: S-32 Schedule session, mobile](../design/screens/S-32_Schedule-session_Mobile_Default.png)

**Figure 3.18: S-32 Schedule session, mobile**

![Figure 3.19: S-42 Reputation and privileges, mobile](../design/screens/S-42_Reputation-and-privileges_Mobile_Default.png)

**Figure 3.19: S-42 Reputation and privileges, mobile**

![Figure 3.20: S-43 Report content, mobile, report state](../design/screens/S-43_Report-Block-Appeal_Mobile_Report.png)

**Figure 3.20: S-43 Report content, mobile, report state**

### 3.1.3 Mentorship views

Students search for verified Peer Mentors and send requests; Peer Mentors answer requests and keep their availability and expertise up to date. Screens: S-35 Find mentors (UC-06), S-37 Request mentorship (UC-06), S-39 Mentor hub (UC-06).

![Figure 3.21: S-35 Find mentors, desktop](../design/screens/S-35_Find-mentors_Desktop_Default.png)

**Figure 3.21: S-35 Find mentors, desktop**

![Figure 3.22: S-39 Mentor hub, desktop](../design/screens/S-39_Mentor-hub_Desktop_Default.png)

**Figure 3.22: S-39 Mentor hub, desktop**

![Figure 3.23: S-35 Find mentors, mobile](../design/screens/S-35_Find-mentors_Mobile_Default.png)

**Figure 3.23: S-35 Find mentors, mobile**

![Figure 3.24: S-37 Request mentorship, mobile](../design/screens/S-37_Request-mentorship_Mobile_Default.png)

**Figure 3.24: S-37 Request mentorship, mobile**

### 3.1.4 Session room

Group members study together with embedded Jitsi Meet voice and video, text chat, and an optional session goal. Screens: S-33 Session room (UC-05).

![Figure 3.25: S-33 Session room, desktop](../design/screens/S-33_Session-room_Desktop_Default.png)

**Figure 3.25: S-33 Session room, desktop**

![Figure 3.26: S-33 Session room, mobile](../design/screens/S-33_Session-room_Mobile_Default.png)

**Figure 3.26: S-33 Session room, mobile**

### 3.1.5 Administrator area

Administrators use a separate area with its own header and navigation. Screens: S-45 Moderation queue (UC-09), S-46 Mentor verification (UC-10), S-47 Users and communities (UC-10).

![Figure 3.27: S-45 Moderation queue, desktop](../design/screens/S-45_Moderation-queue_Desktop_Default.png)

**Figure 3.27: S-45 Moderation queue, desktop**

![Figure 3.28: S-46 Mentor verification, desktop](../design/screens/S-46_Mentor-verification_Desktop_Default.png)

**Figure 3.28: S-46 Mentor verification, desktop**

![Figure 3.29: S-47 Users and communities, desktop](../design/screens/S-47_Users-and-communities_Desktop_Default.png)

**Figure 3.29: S-47 Users and communities, desktop**

## 3.2 Hardware Interfaces

Not applicable. EduConnect is a web application that runs in the user’s browser and on managed cloud services (Section 2.4). It does not control, read from, or connect to dedicated hardware devices, and no hardware-specific drivers or protocols are required. During a study session the browser may ask permission to use the device’s camera and microphone for Jitsi Meet; these are standard browser and operating system features, not hardware interfaces defined by EduConnect.

## 3.3 Software Interfaces

Table 9 separates the internal interfaces between EduConnect’s own components from the external services it uses, as in Figure 2.1. The architecture does not fix library or service versions, so none are stated here; the versions used are recorded in the third-party component list (NFR-41).

**Table 9: Software interfaces**

| **ID** | **Interface** | **Purpose and data exchanged** | **Method** | **Official documentation** |
|---|---|---|---|---|
| ***Internal application interfaces*** | | | | |
| **EIR-9** | Web client ↔ backend REST API | All application functions of Section 4. JSON requests and responses; a session token with each protected request. The client calls only this API, never a provider or the database. | HTTPS, REST, JSON | API documentation in the repository (NFR-48); nextjs.org/docs; react.dev; expressjs.com |
| **EIR-10** | Web client ↔ Socket.IO gateway (in the backend) | Real-time chat, notifications, and presence. Events include message:send, message:new, notification:new, and presence:update. | Socket.IO, authenticated connection | socket.io/docs |
| **EIR-11** | Backend ↔ PostgreSQL with pgvector | Users, sessions, content, messages, background jobs, and embeddings; vector similarity for semantic search. The only data store. | SQL through a PostgreSQL client library | postgresql.org/docs; github.com/pgvector/pgvector |
| ***External services*** | | | | |
| **EIR-12** | Supabase Storage (private bucket) | Resource files and attachments, up to 25 MB, in the formats listed in FR-044, checked for type and size. Served only to authenticated users, by a short-lived link or through the backend. | HTTPS, Supabase storage API | supabase.com/docs/guides/storage |
| **EIR-13** | Gemini API | Text for summaries, tags, task extraction, and moderation screening, and for embeddings; returns text, labels, and vectors. Only minimum content without personal identifiers is sent (FR-042). Limited to 50 requests per user per day (BR-10). | HTTPS, JSON | ai.google.dev/gemini-api/docs |
| **EIR-14** | Jitsi Meet | Session rooms. The backend creates a room name per session and gives the link only to group members; voice and video then flow between participants and Jitsi, not through the backend. | Room link; WebRTC media | jitsi.github.io/handbook |
| **EIR-15** | Resend | Verification and password-reset emails: recipient address, subject, and a time-limited link. Sent by a background job and retried on failure. | HTTPS API | resend.com/docs |
| **EIR-16** | Supporting libraries | An authentication library (Better Auth) that manages database-backed sessions, a password-hashing library (bcrypt or Argon2, NFR-14), and a PostgreSQL client, used inside the backend through their programming interfaces. | Function calls | Each library’s own documentation (NFR-41) |

The AI, moderation, and voice and video interfaces shall be replaceable: a change of provider shall affect only the interface module (NFR-49).

## 3.4 Communications Interfaces

Table 10 lists the communication channels. All data is exchanged as JSON in UTF-8 (NFR-44) with times in UTC (NFR-46); file formats and sizes are limited as in FR-044.

**Table 10: Communications interfaces**

| **ID** | **Channel** | **Protocol and format** | **Security and authentication** | **Communication requirements** |
|---|---|---|---|---|
| **EIR-17** | Web client ↔ backend (REST) | HTTPS with JSON bodies; files sent over the same channel; errors in one consistent JSON format. | TLS 1.2 or higher, with HTTP redirected to HTTPS \[5\]. Each protected request carries a session token that is checked against an active session and the user’s role. | 95% of standard requests within 2 s (NFR-2); 25 MB upload within 60 s (NFR-7). |
| **EIR-18** | Web client ↔ backend (real-time) | Socket.IO (WebSocket transport) with JSON event payloads. | Same TLS protection; authenticated connection, closed when the session is revoked; messages from blocked senders are not delivered (FR-083). | Messages reach online users within 1 s for 95% (NFR-5); disconnected status and resend (FR-081). |
| **EIR-19** | Browser ↔ Jitsi Meet (voice and video) | WebRTC media sent directly between participants and Jitsi \[9\]; the session link is sent over HTTPS. | Room link given only to group members, with a random room name per session. WebRTC requires encrypted media. | Audio-only or chat-only when the connection is weak (FR-063, NFR-12). |
| **EIR-20** | Backend ↔ Gemini, Supabase Storage, Resend | HTTPS requests to the provider’s API; JSON, or file content for storage. | Provider keys are held on the server and never sent to the browser. | AI requests cancelled after 30 s (NFR-4); a failing service is handled by fallbacks (NFR-12, FR-040, FR-105). |
| **EIR-21** | Backend ↔ database | PostgreSQL client protocol (SQL) to the managed database. | Reachable only from the backend, not from the browser. | Each module accesses data only through its defined interface (NFR-47). |

**Authentication and encryption.** Users log in with email and password, which creates a session record and a signed token. Sessions expire after 30 minutes of inactivity, and logout, suspension, or a password reset ends them at once (FR-008, FR-108, NFR-15). The server checks role and membership and validates all input on every protected request (FR-011, NFR-16, NFR-17).

# 4. System Features

This section specifies the ten system features of EduConnect. The features are organised by functional module: accounts and communities first, then collaboration and support (Q&A, resources, study groups, mentorship, and communication), then engagement, moderation, and administration. Each feature is described by its purpose, roles, and priority (4.X.1), its stimulus/response behaviour with a use case description (4.X.2), and its functional requirements (4.X.3).

**Actors.** Visitor (unregistered user); Student; Peer Mentor, a user who gives free academic guidance and who can also use all Student functions; Administrator, who also acts as moderator; and AI services, a supporting component that never makes final decisions.

**Priority and conventions.** High means essential to the core system or required by other features; Medium means important but not required for core operation. Functional requirements are numbered continuously (FR-001 onward) and use case identifiers UC-01 to UC-10 follow the feature order.

**Overview of System Features**

**Table 11: System features and priorities**

| **No.** | **Feature** | **Priority** |
|---|---|---|
| 4.1 | User Authentication and Profile Management | High |
| 4.2 | Course Communities | High |
| 4.3 | Academic Q&A and AI-Assisted Research | High |
| 4.4 | Resource Management | High |
| 4.5 | Study Groups and Sessions | High |
| 4.6 | Peer Mentorship | High |
| 4.7 | Real-Time Communication | High |
| 4.8 | Reputation and Gamification | Medium |
| 4.9 | Content Moderation and Reporting | High |
| 4.10 | Administration and User Management | High |

![Figure 4.1: Use case diagram, Sections 4.1 to 4.4](media/srs-fig-4-1.png)

Figure 4.1: Use case diagram, Sections 4.1 to 4.4

![Figure 4.2: Use case diagram, Sections 4.5 to 4.10](media/srs-fig-4-2.png)

Figure 4.2: Use case diagram, Sections 4.5 to 4.10

## 4.1 User Authentication and Profile Management

### 4.1.1 Description and Priority

This feature lets visitors register, verify their account, log in, and recover their password, and enforces role-based access for Students, Peer Mentors, and Administrators. It also lets users maintain a profile, including courses for students and expertise and availability for Peer Mentors, and control what others can see. A guided onboarding flow helps first-year students select courses and discover communities and mentors.

**User roles:** Visitor, Student, Peer Mentor, Administrator.

**Priority:** High. All other features depend on identified users, role-based access, and profile data.

### 4.1.2 Stimulus/Response Sequences

**Table 12: Stimulus and response sequences, User Authentication and Profile Management**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A visitor submits valid registration details. | The system creates a pending account, sends a verification link, and asks the visitor to verify the email address. |
| A visitor registers with an existing email address or invalid fields. | The system rejects the registration and displays a message for each problem; no account is created. |
| A user enters valid credentials. | The system starts a session and opens the home page for the user’s role; on first login it starts onboarding. |
| A user enters wrong credentials, or exceeds the failed-attempt limit. | The system shows a generic error without revealing which value was wrong and, at the limit, temporarily blocks login. |
| A user requests a password reset. | The system shows the same confirmation for any address and, if registered, sends a time-limited reset link. |
| A user requests a page or action outside their role, or acts after the session expired. | The system denies the request with an access-denied message, or redirects to login when the session has expired. |
| A user saves a profile with valid data. | The system saves the profile and confirms. |
| A user saves invalid data (empty required field, end time before start time, unsupported picture). | The system highlights the invalid fields, explains each error, and keeps the entered data. |
| A user changes a field’s privacy setting. | The system applies it immediately; other users see only the fields the owner made visible. |

#### Use Case Description

**Table 13: Use case UC-01, User Authentication and Profile Management**

- **Use Case ID:** UC-01
- **Use Case Name:** Log in to the Platform
- **Primary Actor:** Registered user (Student, Peer Mentor, or Administrator)
- **Secondary Actors:** None
- **Preconditions:** 
   1. The user has a verified account that is not suspended.
- **Main Success Flow:** 
   1. The user opens the login page and submits an email address and password.
   2. The system validates the input and verifies the credentials.
   3. The system checks that the account is active.
   4. The system starts an authenticated session.
   5. The system opens the home page for the user’s role.
- **Alternative Flows:** 
   1. At step 1, the user selects “Forgot password”; the system starts the password reset flow.
   2. At step 3, the account is not yet verified; the system offers to resend the verification link.
- **Exception Flows:** 
   1. At step 2, the credentials are incorrect; the system shows a generic error, records the failed attempt, and returns to step 1; at the attempt limit it temporarily blocks login.
   2. At step 3, the account is suspended; the system denies access and shows a suspension message.
- **Postconditions:** 
   1. The user holds an authenticated session limited to the permissions of their role.

![Figure 4.3: Sequence diagram: log in to the platform (UC-01, Section 4.1)](media/srs-fig-4-3.png)

Figure 4.3: Sequence diagram: log in to the platform (UC-01, Section 4.1)

### 4.1.3 Functional Requirements

**FR-001:** The system shall allow a visitor to register by providing a name, an email address, a password, and a role (Student or Peer Mentor).

**FR-002:** The system shall validate registration inputs, including required fields, email format, and a password policy, display a field-level error for each invalid input, and reject an email address that is already registered.

**FR-003:** The system shall activate an account only after the user opens the emailed verification link before it expires and shall allow the link to be resent.

**FR-004:** The system shall, in a later release, verify that a user is a university student; this release registers users with an email address and password only (TBD-1).

**FR-005:** The system shall allow a registered user to log in with the registered email address and password and shall validate the credentials before granting access.

**FR-006:** The system shall display a generic error message when authentication fails and shall temporarily block login after a number of consecutive failed attempts.

**FR-007:** The system shall deny login to suspended accounts and display a suspension message.

**FR-008:** The system shall use token-based sessions that expire after an inactivity period and are invalidated at logout.

**FR-009:** The system shall allow a user to reset a forgotten password through a time-limited link sent to the registered email address.

**FR-010:** The system shall store passwords only in hashed form.

**FR-011:** The system shall enforce role-based access control for the Student, Peer Mentor, and Administrator roles on the server for every protected request, deny unauthorised requests, and record the attempt.

**FR-012:** The system shall allow a user to create and edit a profile containing name, university, program, year of study, biography (at most 1,000 characters), and a JPG or PNG profile picture of at most 25 MB.

**FR-013:** The system shall allow a student to select the courses in which they are enrolled or interested.

**FR-014:** The system shall allow a Peer Mentor to specify expertise areas by course and topic and weekly availability slots, and shall reject a slot whose end time is not after its start time.

**FR-015:** The system shall provide a skippable guided onboarding flow on first login that ends with suggested course communities and mentors.

**FR-016:** The system shall allow a user to set the visibility of each profile field and shall show other users only the visible fields.

**FR-017:** The system shall allow a user to request deletion of their account and personal data, subject to retention rules.

## 4.2 Course Communities

### 4.2.1 Description and Priority

This feature provides one community per course. Users search for and join communities, and each community page brings together the questions, resources, study groups, and available mentors of that course. Students can request communities that do not exist, and Administrators create, edit, and archive communities.

**User roles:** Student, Peer Mentor, Administrator.

**Priority:** High. Course-based organisation is the structure on which Q&A, resources, groups, and mentor discovery are built.

### 4.2.2 Stimulus/Response Sequences

**Table 14: Stimulus and response sequences, Course Communities**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A user searches for a course by name or code. | The system lists the matching communities with description and member count. |
| A search finds no community. | The system shows a “no results” message and offers to submit a community request. |
| A student selects Join. | The system adds the membership, lists the community under “My Courses”, and opens its page. |
| A non-member tries to post in a community. | The system blocks the action and prompts the user to join. |
| A student leaves a community. | The system asks for confirmation, removes the membership, and keeps the student’s earlier posts. |
| An Administrator approves a community request, or creates a community with an existing course code. | The system creates the community and notifies the requester; a duplicate course code is rejected with a message. |

#### Use Case Description

**Table 15: Use case UC-02, Course Communities**

- **Use Case ID:** UC-02
- **Use Case Name:** Join a Course Community
- **Primary Actor:** Student
- **Secondary Actors:** None
- **Preconditions:** 
   1. The student is logged in and an active community exists.
- **Main Success Flow:** 
   1. The student searches for a course by name or code.
   2. The system lists the matching communities.
   3. The student opens a community overview.
   4. The student selects Join.
   5. The system adds the membership and opens the community page.
- **Alternative Flows:** 
   1. At step 2, no community matches; the student submits a request for a new community and the system notifies Administrators.
- **Exception Flows:** 
   1. At step 4, the student is already a member; the system opens the community page.
   2. At step 4, the community is archived; the system displays a message and does not add the membership.
- **Postconditions:** 
   1. The student is a member and can post in the community.

![Figure 4.4: Sequence diagram: search for, join, or request a course community (Section 4.2)](media/srs-fig-4-4.png)

Figure 4.4: Sequence diagram: search for, join, or request a course community (Section 4.2)

### 4.2.3 Functional Requirements

**FR-018:** The system shall allow users to browse and search course communities by course name and course code and to view a community’s description and member count before joining.

**FR-019:** The system shall allow a student to join and to leave a community, shall prevent duplicate memberships, and shall retain a leaving member’s earlier content.

**FR-020:** The system shall list each user’s joined communities under “My Courses”.

**FR-021:** The system shall display on each community page the questions, resources, study groups, and available mentors of that course.

**FR-022:** The system shall restrict posting in a community to its members.

**FR-023:** The system shall allow a student to request a community that does not exist and shall notify Administrators of the request and the requester of the decision.

**FR-024:** The system shall allow Administrators to create, edit, and archive communities and shall reject a community whose course code duplicates an existing one.

## 4.3 Academic Q&A and AI-Assisted Research

### 4.3.1 Description and Priority

Members of a course community post questions, answer, comment, vote on answers, and mark answers as accepted or verified. AI-assisted research supports this with semantic search across questions, answers, and resources, duplicate detection before posting, source-linked summaries, and automatic tagging of content. When no answer exists, it suggests suitable peers, mentors, or study groups. AI directs students to existing content and people and never generates solutions to graded assignments.

**User roles:** Student, Peer Mentor, Administrator. AI services act as a supporting component.

**Priority:** High. Peer Q&A is the core support activity, and fast retrieval of existing answers is a core requirement of the proposal.

### 4.3.2 Stimulus/Response Sequences

**Table 16: Stimulus and response sequences, Academic Q&A and AI-Assisted Research**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A member searches with a query. | The system shows ranked questions, answers, and resources with their type and course. |
| A search finds nothing relevant. | The system suggests peers, mentors, or study groups for the course and offers to post a question. |
| A member requests a summary of results or of a long thread. | The system shows a summary labelled as AI-generated with a link to each source; if content is insufficient, it says so. |
| A member submits a question with valid input. | The system checks for similar threads, screens the content, publishes the question with tags, and shows it. |
| A member submits an empty field, or a bad attachment. | The system rejects invalid input with messages; flagged posts are held for review. |
| A member posts an answer; the author accepts it. | The system publishes the answer, notifies the author, and shows the accepted indicator after acceptance. |
| A member votes on an answer, including their own. | The system records one upvote or downvote on another’s answer, lets the member change or remove it, and rejects a vote on the member’s own post. |
| The AI service is unavailable or the usage limit is reached. | The system falls back to keyword search, informs the member, and continues to accept posts. |

#### Use Case Description

**Table 17: Use case UC-03, Academic Q&A and AI-Assisted Research**

- **Use Case ID:** UC-03
- **Use Case Name:** Search and Post a Question
- **Primary Actor:** Student
- **Secondary Actors:** AI services (search, moderation)
- **Preconditions:** 
   1. The student is logged in and is a member of the course community.
- **Main Success Flow:** 
   1. The student searches for the topic.
   2. The system returns ranked results and offers a source-linked summary.
   3. The student finds no suitable answer and selects “Ask a Question”.
   4. The student enters a title and description and may attach files.
   5. The system displays the closest answered threads.
   6. The student confirms and submits.
   7. The system validates and screens the question.
   8. The system tags and publishes the question.
- **Alternative Flows:** 
   1. At step 5, the student finds an answer and opens that thread; no question is posted.
   2. At step 7, moderation flags the question; the system holds it for human review and informs the student.
- **Exception Flows:** 
   1. At step 7, validation fails; the system shows messages and returns to step 4.
   2. At step 2 or 7, the AI service is unavailable; the system uses keyword search or records that screening is pending.
- **Postconditions:** 
   1. The question is published or held for review.

![Figure 4.5: Sequence diagram: post a question with duplicate check and moderation (UC-03, Sections 4.3 and 4.9)](media/srs-fig-4-5.png)

Figure 4.5: Sequence diagram: post a question with duplicate check and moderation (UC-03, Sections 4.3 and 4.9)

![Figure 4.6: Sequence diagram: AI-assisted search and summary (UC-03, Section 4.3)](media/srs-fig-4-6.png)

Figure 4.6: Sequence diagram: AI-assisted search and summary (UC-03, Section 4.3)

![Figure 4.7: Activity diagram: ask and answer a question (UC-03, Sections 4.3 and 4.9)](media/srs-fig-4-7.png)

Figure 4.7: Activity diagram: ask and answer a question (UC-03, Sections 4.3 and 4.9)

### 4.3.3 Functional Requirements

**FR-025:** The system shall allow a community member to post a question with a title, a description, and optional attachments, and shall validate required fields and length limits (title 5 to 200 characters, description at most 20,000 characters).

**FR-026:** The system shall allow members to post answers and comments and shall prevent new answers on a closed or locked question.

**FR-027:** The system shall allow a question’s author to mark one answer as accepted.

**FR-028:** The system shall display a verified badge on answers verified by a Peer Mentor or an Administrator.

**FR-029:** The system shall allow each member one vote per answer, either an upvote or a downvote, shall let the member change or remove that vote, and shall reject votes on the member’s own posts.

**FR-030:** The system shall allow authors to edit and delete their own posts, mark edited posts as edited, and allow questions to be sorted by recency and vote score and filtered to unanswered.

**FR-031:** The system shall submit each new question and answer to content moderation (see 4.9) and shall tell the author when a post is held for review.

**FR-117:** The system shall allow a Peer Mentor or an Administrator to mark another member’s answer as verified.

**FR-032:** The system shall provide search from the home page and each community that retrieves questions, answers, and resources by semantic similarity, ranks them by relevance, and allows filtering by course and content type.

**FR-033:** The system shall show the closest answered threads while a question is being composed and shall let the author continue posting.

**FR-034:** The system shall generate on request a summary of search results or a discussion thread in which each statement links to its source.

**FR-035:** The system shall label all AI-generated output as AI-generated.

**FR-036:** The system shall suggest suitable peers, mentors, or study groups by course and topic when no relevant answer exists.

**FR-037:** The system shall not generate solutions to graded assignments and shall direct such requests to existing resources and people.

**FR-038:** The system shall assign course and topic tags automatically to questions and resources, label them as AI-generated, and allow users to correct them.

**FR-039:** The system shall exclude removed and held content from search results and summaries.

**FR-040:** The system shall fall back to keyword search when the AI service is unavailable and shall limit AI-assisted requests per user per period, informing the user when the limit is reached.

**FR-041:** The system shall allow users to report irrelevant or inaccurate AI output and shall record each report.

**FR-042:** The system shall send external AI providers only the minimum content needed and shall remove personal identifiers where possible for all AI-assisted features.

## 4.4 Resource Management

### 4.4.1 Description and Priority

Members upload, browse, preview, and download academic resources (documents, PDFs, images, and videos) within a course community. Uploads are screened by moderation, and the system warns when an upload closely resembles an existing resource to discourage reuse of shared coursework. Resources are grouped automatically into collections by course and topic.

**User roles:** Student, Peer Mentor, Administrator.

**Priority:** High. Resource sharing is one of the in-scope support areas and a main source of reusable help.

### 4.4.2 Stimulus/Response Sequences

**Table 18: Stimulus and response sequences, Resource Management**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A member uploads a valid file with a title and course. | The system stores and screens the file, publishes it in the course collection, and confirms. |
| A member uploads an unsupported or oversized file. | The system rejects the file and shows the accepted formats and maximum size. |
| The connection drops during an upload. | The system reports the failure and lets the member retry with the entered metadata kept. |
| An upload is very similar to an existing resource. | The system warns the uploader and lets them cancel or continue. |
| Moderation flags an upload. | The system holds the resource for review and informs the uploader. |
| A member browses, filters, opens, or downloads resources. | The system lists resources by course and collection and provides a preview or the file. |
| An uploader edits or deletes their resource. | The system saves the change, or removes the resource after confirmation. |

#### Use Case Description

**Table 19: Use case UC-04, Resource Management**

- **Use Case ID:** UC-04
- **Use Case Name:** Upload an Academic Resource
- **Primary Actor:** Student
- **Secondary Actors:** AI services (moderation, similarity, tagging)
- **Preconditions:** 
   1. The student is logged in and is a member of the course community.
- **Main Success Flow:** 
   1. The student selects Upload and chooses a file.
   2. The student enters a title, description, and course and submits.
   3. The system validates the file type and size.
   4. The system stores the file and its metadata.
   5. The system screens the file and checks it for similarity.
   6. The system publishes the resource, tags it, and adds it to a collection.
   7. The system confirms the upload.
- **Alternative Flows:** 
   1. At step 5, a similar resource exists; the system warns the student, who may cancel or continue.
   2. At step 5, moderation flags the file; the system holds it for review and informs the student.
- **Exception Flows:** 
   1. At step 3, the file is invalid; the system shows the accepted formats and size and returns to step 1.
   2. At step 4, the transfer or storage fails; the system keeps the metadata and offers a retry.
- **Postconditions:** 
   1. The resource is published or held for review, and the upload is recorded as a contribution.

![Figure 4.8: Sequence diagram: upload an academic resource (UC-04, Sections 4.4 and 4.9)](media/srs-fig-4-8.png)

Figure 4.8: Sequence diagram: upload an academic resource (UC-04, Sections 4.4 and 4.9)

![Figure 4.9: Activity diagram: upload an academic resource (UC-04, Sections 4.4 and 4.9)](media/srs-fig-4-9.png)

Figure 4.9: Activity diagram: upload an academic resource (UC-04, Sections 4.4 and 4.9)

### 4.4.3 Functional Requirements

**FR-043:** The system shall allow a community member to upload a resource with a title, a course, and an optional description.

**FR-044:** The system shall accept only PDF, DOCX, PPTX, TXT, JPG, PNG, and MP4 files of at most 25 MB and shall display an error for non-compliant files.

**FR-045:** The system shall store each file with its metadata and shall allow a failed upload to be retried without re-entering the metadata.

**FR-046:** The system shall submit each uploaded resource to content moderation (see 4.9).

**FR-047:** The system shall warn an uploader when a file is highly similar to an existing resource and allow the uploader to cancel or continue.

**FR-048:** The system shall display resources by course and collection, filterable by type and topic.

**FR-049:** The system shall group resources automatically into collections by course and topic.

**FR-050:** The system shall allow authenticated members to preview and download resources and shall deny access to unauthenticated users.

**FR-051:** The system shall allow an uploader to edit the metadata of and delete their own resources.

**FR-052:** The system shall notify the uploader when a resource is published, held for review, or removed.

## 4.5 Study Groups and Sessions

### 4.5.1 Description and Priority

Students create and join study groups within a course community. Group members set shared goals, and keep a task list in which AI extracts tasks and deadlines from group discussions. Groups schedule study sessions with voice, video, or chat through an established third-party solution, state goals at the start, and check in at the end. Progress is shown supportively, without public ranking, so that accountability does not create heavy pressure.

**User roles:** Student, Peer Mentor (as member), Administrator.

**Priority:** High. Study groups provide the group step of the peer-to-group progression and the platform’s accountability mechanism.

### 4.5.2 Stimulus/Response Sequences

**Table 20: Stimulus and response sequences, Study Groups and Sessions**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A student creates a group with valid details. | The system creates the group, makes the student its owner, and opens the group page. |
| A student submits a missing or duplicate group name. | The system rejects the request and shows a message. |
| A student joins an open group, or requests to join an approval-required or full group. | The system adds the student to an open group, sends a pending request to the owner of an approval-required group, and rejects joining a full group. |
| An owner approves or rejects a request, assigns a role, or removes a member. | The system updates the membership or role and notifies the affected user. |
| A member adds a goal or task, or marks a task complete. | The system updates the goal list and the progress shown to all members. |
| A member schedules a session in the future, or in the past. | The system saves a future session and notifies members; a past start time is rejected with a message. |
| A member joins an active session. | The system opens the session room with participants and chat; if bandwidth is low, it offers audio-only or chat-only participation. |
| A member submits an end-of-session check-in, or skips it. | The system records attendance and the check-in if given, and applies no penalty if skipped. |
| A non-member opens a private group or session. | The system denies access with an access-denied message. |

#### Use Case Description

**Table 21: Use case UC-05, Study Groups and Sessions**

- **Use Case ID:** UC-05
- **Use Case Name:** Create a Study Group and Schedule a Session
- **Primary Actor:** Student (group owner)
- **Secondary Actors:** Voice and video service
- **Preconditions:** 
   1. The student is logged in and is a member of the course community.
- **Main Success Flow:** 
   1. The student selects “Create Study Group” and enters a name, description, and join type.
   2. The system validates the data and the uniqueness of the name.
   3. The system creates the group and assigns the student as owner.
   4. The owner schedules a session with a title, date, time, and duration.
   5. The system validates that the start time is in the future and saves the session.
   6. The system notifies the group members.
- **Alternative Flows:** 
   1. After step 3, the owner invites members by search; the system notifies each invitee.
- **Exception Flows:** 
   1. At step 2, a field is missing or the name is taken; the system shows a message and returns to step 1.
   2. At step 5, the start time is in the past; the system rejects it and returns to step 4.
- **Postconditions:** 
   1. The group exists with the student as owner, and the session appears on the group page.

![Figure 4.10: Sequence diagram: schedule and attend a study session (UC-05, Section 4.5)](media/srs-fig-4-10.png)

Figure 4.10: Sequence diagram: schedule and attend a study session (UC-05, Section 4.5)

![Figure 4.11: Activity diagram: schedule and attend a study session (UC-05, Section 4.5)](media/srs-fig-4-11.png)

Figure 4.11: Activity diagram: schedule and attend a study session (UC-05, Section 4.5)

### 4.5.3 Functional Requirements

**FR-053:** The system shall allow a community member to create a study group with a name, a description, and a join type (open or approval required), and shall require the name to be unique within the course.

**FR-054:** The system shall assign the creator as group owner and allow the owner to invite and remove members and to set a member limit.

**FR-055:** The system shall allow members to browse and search study groups and to join open groups or request to join approval-required groups, and shall notify the requester of the owner’s decision.

**FR-056:** The system shall allow an owner to assign distinct roles to members and shall show each member’s role to the group.

**FR-057:** The system shall allow members to create goals with a description and due date and to maintain a shared task list in which tasks can be created, assigned, edited, and completed.

**FR-058:** The system shall extract tasks and deadlines from group discussions into the task list, label them as AI-extracted, and allow members to edit or delete them.

**FR-059:** The system shall show goal and task progress to group members.

**FR-060:** The system shall restrict the content and sessions of a private group to its members.

**FR-061:** The system shall allow a member to schedule a session with a title, date, start time, and duration, shall reject a start time in the past, and shall notify members of scheduled, changed, and cancelled sessions.

**FR-062:** The system shall allow the organiser to edit or cancel a session and shall allow members to respond to the invitation.

**FR-063:** The system shall provide a session room with text chat and voice and video through an established third-party solution (Jitsi Meet), with audio-only and chat-only participation when the connection is weak.

**FR-064:** The system shall allow a member to state a goal at the start of a session and submit a check-in at the end (completed, partly completed, or not completed); both shall be optional and unpenalised.

**FR-065:** The system shall record each member’s attendance and show each member their own attendance and goal-completion history.

**FR-066:** The system shall offer a summary of the session chat, labelled as AI-generated, when a session ends.

**FR-116:** The system shall allow the owner of a study group to set the group as public or private when creating it.

## 4.6 Peer Mentorship

### 4.6.1 Description and Priority

Peer Mentors provide free academic guidance. They submit a verification request, publish expertise and availability, and respond to requests; students discover mentors by course, topic, and availability, view their ratings and reputation, send mentorship requests, and rate the mentor afterwards. Matching uses subject, availability, and reputation, and only verified mentors are listed. Conversations take place through the platform’s messaging (see 4.7).

**User roles:** Student, Peer Mentor, Administrator (verification, see 4.10).

**Priority:** High. Peer mentorship is an in-scope support area and gives first-year students structured guidance.

### 4.6.2 Stimulus/Response Sequences

**Table 22: Stimulus and response sequences, Peer Mentorship**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A student searches for mentors by course, topic, and availability. | The system lists verified mentors ranked by subject match, availability, and reputation. |
| A search finds no mentor. | The system suggests widening the filters, posting a question, or joining a study group. |
| A student opens a mentor profile. | The system shows expertise, availability, reputation, ratings, and reviews. |
| A student submits a mentorship request. | The system records it as pending and notifies the mentor. |
| A student sends a second request to the same mentor for the same course while one is pending. | The system rejects the request with a message. |
| A mentor accepts, declines, or does not respond in time. | The system notifies the student and opens a conversation on acceptance, suggests other mentors on decline, and marks the request expired on timeout. |
| A student rates a mentor after an accepted mentorship, or without one. | The system records the rating and updates the mentor’s rating; a rating without an accepted mentorship is rejected. |
| A Peer Mentor submits a verification request. | The system queues it for an Administrator and shows it as pending. |

#### Use Case Description

**Table 23: Use case UC-06, Peer Mentorship**

- **Use Case ID:** UC-06
- **Use Case Name:** Request Peer Mentorship
- **Primary Actor:** Student
- **Secondary Actors:** Peer Mentor
- **Preconditions:** 
   1. The student is logged in and a verified mentor with matching expertise exists.
- **Main Success Flow:** 
   1. The student opens “Find a Mentor” and enters a course or topic and optional availability.
   2. The system lists matching verified mentors ranked by relevance.
   3. The student opens a mentor profile and selects “Request Mentorship” with a short message.
   4. The system validates and records the request as pending.
   5. The system notifies the mentor.
   6. The mentor accepts the request.
   7. The system notifies the student and opens a conversation.
- **Alternative Flows:** 
   1. At step 2, no mentor matches; the system suggests widening the filters, posting a question, or joining a study group.
   2. At step 6, the mentor declines or the 72-hour response period expires; the system notifies the student and suggests other mentors.
- **Exception Flows:** 
   1. At step 4, a request to this mentor for the same course is pending; the system rejects the request.
   2. At step 4, the mentor is no longer available or is suspended; the system informs the student and returns to step 2.
- **Postconditions:** 
   1. The request has a recorded status and, if accepted, the two users can communicate.

![Figure 4.12: Sequence diagram: find a mentor and request mentorship (UC-06, Section 4.6)](media/srs-fig-4-12.png)

Figure 4.12: Sequence diagram: find a mentor and request mentorship (UC-06, Section 4.6)

### 4.6.3 Functional Requirements

**FR-067:** The system shall allow a Peer Mentor to submit a verification request with supporting credentials and shall list only verified mentors in mentor search.

**FR-068:** The system shall allow students to search mentors by course, topic, and availability and shall rank results by subject match, availability, and reputation.

**FR-069:** The system shall show on each mentor profile the expertise, availability, reputation, ratings, and reviews.

**FR-070:** The system shall allow a student to send a mentorship request with a course or topic and a message and shall reject a second request to the same mentor for the same course while one is pending.

**FR-071:** The system shall notify a mentor of each request, allow the mentor to accept or decline it, and notify the student of the decision.

**FR-072:** The system shall mark a request as expired when the mentor does not respond within 72 hours.

**FR-073:** The system shall open a conversation between the student and the mentor when a request is accepted.

**FR-074:** The system shall suggest alternative mentors, questions, or study groups when no mentor matches or a request is declined or expires.

**FR-075:** The system shall allow a student to rate and comment on a mentor only after an accepted mentorship.

**FR-076:** The system shall allow a Peer Mentor to update expertise and availability at any time.

## 4.7 Real-Time Communication

### 4.7.1 Description and Priority

This feature provides real-time messaging in study group chats, course channels, and direct messages, with message history, user presence, and in-app notifications. Users can limit notifications by event type and group so that reminders remain supportive. Messages are screened by moderation, and the feature stays usable on weak networks.

**User roles:** Student, Peer Mentor, Administrator.

**Priority:** High. Messaging and notifications connect the collaborative features and keep core activities in one place.

### 4.7.2 Stimulus/Response Sequences

**Table 24: Stimulus and response sequences, Real-Time Communication**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A member sends a message in a group chat, channel, or direct conversation. | The system screens and stores the message and delivers it in real time to online recipients. |
| A member sends an empty or over-length message. | The system does not send it and shows the reason. |
| The recipient is offline. | The system stores the message and delivers it at the next login with an unread indicator. |
| The sender’s connection is lost. | The system shows a disconnected status, marks unsent messages, and offers to resend them on reconnection. |
| Moderation flags a message. | The system withholds it from other users and informs the sender that it is under review. |
| A blocked user messages the user who blocked them. | The system does not deliver the message. |
| A relevant event occurs (new answer, join request, session reminder, mentorship request, moderation outcome). | The system shows an in-app notification according to the user’s preferences. |

#### Use Case Description

**Table 25: Use case UC-07, Real-Time Communication**

- **Use Case ID:** UC-07
- **Use Case Name:** Send a Message in a Group Chat
- **Primary Actor:** Student (group member)
- **Secondary Actors:** AI services (moderation)
- **Preconditions:** 
   1. The student is logged in, is a member of the group, and is connected.
- **Main Success Flow:** 
   1. The student opens the group chat.
   2. The system loads the message history and member presence.
   3. The student enters and sends a message.
   4. The system validates and screens the message.
   5. The system stores the message.
   6. The system delivers it in real time to online members.
- **Alternative Flows:** 
   1. At step 6, a member is offline; the system delivers the message at the next login and notifies the member per their preferences.
- **Exception Flows:** 
   1. At step 4, the message is empty or too long; the system shows a message and returns to step 3.
   2. At step 4, moderation flags the message; the system withholds it and informs the student.
   3. At step 6, the connection is lost; the system marks the message unsent and offers to resend it.
- **Postconditions:** 
   1. The message is stored in the conversation history.

![Figure 4.13: Sequence diagram: send a message in a group chat (UC-07, Section 4.7)](media/srs-fig-4-13.png)

Figure 4.13: Sequence diagram: send a message in a group chat (UC-07, Section 4.7)

### 4.7.3 Functional Requirements

**FR-077:** The system shall provide real-time text messaging in study group chats, course channels, and direct messages.

**FR-078:** The system shall reject empty messages and messages longer than 2,000 characters.

**FR-079:** The system shall store messages, show the earlier messages when a conversation is opened, and deliver messages to offline users at their next login with an unread indicator.

**FR-080:** The system shall show user presence and allow a user to hide their presence.

**FR-081:** The system shall show a disconnected status on connection loss and mark unsent messages so that they can be resent.

**FR-082:** The system shall submit each message to content moderation (see 4.9).

**FR-083:** The system shall not deliver messages from a user who has been blocked by the recipient and shall allow a user to restrict who may send them direct messages.

**FR-084:** The system shall show in-app notifications for relevant events, including new answers and comments, join requests, invitations, session reminders, mentorship requests, and moderation outcomes.

**FR-085:** The system shall allow a user to enable or disable notifications by event type and by group.

**FR-086:** The system shall provide a notification list in which users can open and mark notifications as read.

## 4.8 Reputation and Gamification

### 4.8.1 Description and Priority

This feature rewards meaningful contributions, such as accepted and verified answers, shared resources, and mentoring, with points, reputation levels, and privileges. The model is hybrid: essential content stays free to access while contributions earn points and privileges. Rules reward meaningful exchanges rather than activity counts, and there are no public rankings that could add pressure.

**User roles:** Student, Peer Mentor, Administrator (rule configuration).

**Priority:** Medium. Incentives sustain contribution, but the platform remains usable without them.

### 4.8.2 Stimulus/Response Sequences

**Table 26: Stimulus and response sequences, Reputation and Gamification**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| An answer is accepted or verified. | The system awards points to the answerer, updates their reputation, and notifies them. |
| A user reaches a privilege threshold. | The system unlocks the privilege and notifies the user. |
| A user opens their contribution history or another user’s profile. | The system lists contributions and points for the owner, and shows level and ratings on the profile. |
| A user gives themselves points through their own post. | The system awards none. |
| A rewarded contribution is removed by moderation. | The system reverses the points and updates the reputation. |
| A user uses a privilege without the required reputation. | The system denies the action and states the requirement. |
| An Administrator changes point rules. | The system applies them to later contributions only and logs the change. |

#### Use Case Description

**Table 27: Use case UC-08, Reputation and Gamification**

- **Use Case ID:** UC-08
- **Use Case Name:** Earn Reputation for an Accepted Answer
- **Primary Actor:** Student or Peer Mentor (answerer)
- **Secondary Actors:** Student (question author)
- **Preconditions:** 
   1. An answer has been posted to an open question.
- **Main Success Flow:** 
   1. The question author marks the answer as accepted.
   2. The system verifies that the author owns the question and is not the answerer.
   3. The system awards points according to the point rules.
   4. The system updates the answerer’s reputation and level.
   5. The system checks privilege thresholds and notifies the answerer.
- **Alternative Flows:** 
   1. At step 5, a threshold is reached; the system unlocks the privilege and includes it in the notification.
   2. At step 1, the author changes the accepted answer; the system reverses the earlier award and awards the new one.
- **Exception Flows:** 
   1. At step 2, the author is the answerer; the system awards no points.
   2. At step 3, the update fails; the system retries without awarding the points twice.
- **Postconditions:** 
   1. The answerer’s points and reputation reflect the accepted answer and the award is in their history.

![Figure 4.14: Activity diagram: award reputation for an accepted answer (Section 4.8)](media/srs-fig-4-14.png)

Figure 4.14: Activity diagram: award reputation for an accepted answer (Section 4.8)

### 4.8.3 Functional Requirements

**FR-087:** The system shall award points for defined contributions, including accepted and verified answers, shared resources, and completed mentorships.

**FR-088:** The system shall show each user’s points, reputation level, and contribution summary on their profile and a history of their contributions.

**FR-089:** The system shall unlock defined privileges when reputation reaches set thresholds, and shall deny a privilege when the requirement is not met and state the requirement.

**FR-090:** The system shall keep essential content free to access regardless of points.

**FR-091:** The system shall not award points for actions on a user’s own content and shall not award points twice for the same contribution.

**FR-092:** The system shall reverse points earned from a contribution that moderation removes.

**FR-093:** The system shall aggregate mentor ratings and display the aggregate on mentor profiles.

**FR-094:** The system shall allow Administrators to configure point rules and thresholds, applying changes only to later contributions.

## 4.9 Content Moderation and Reporting

### 4.9.1 Description and Priority

AI screens posts, messages, and uploaded resources for abuse, harassment, spam, and likely academic-integrity violations, such as requests to complete graded work. Flagged items enter an Administrator queue with the reason, and a human Administrator makes the final decision. Users can report content, block other users, and appeal removals.

**User roles:** Administrator (moderator), Student, Peer Mentor. AI services act as a supporting component.

**Priority:** High. Safe participation and academic integrity are essential, and the proposal requires moderation of new content.

### 4.9.2 Stimulus/Response Sequences

**Table 28: Stimulus and response sequences, Content Moderation and Reporting**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| A user submits a post, message, or resource. | The system screens it and publishes it if no issue is found. |
| Moderation flags submitted content. | The system withholds it, informs the author, and adds it to the queue with the reason. |
| An Administrator approves a flagged item. | The system publishes it and notifies the author. |
| An Administrator removes an item with a reason. | The system removes it, notifies the author with the reason, and logs the decision. |
| An author appeals a removal. | The system queues the appeal; an Administrator reviews it with the original decision and the author’s explanation. |
| A user reports an item, or reports it again. | The system queues the report and confirms; a repeated report by the same user is acknowledged without creating a new report. |
| A user blocks another user. | The system stops message delivery from the blocked user and confirms. |
| The moderation service is unavailable. | The system applies the fallback handling and records that screening is pending. |

#### Use Case Description

**Table 29: Use case UC-09, Content Moderation and Reporting**

- **Use Case ID:** UC-09
- **Use Case Name:** Review Flagged Content
- **Primary Actor:** Administrator
- **Secondary Actors:** Content author; AI services (moderation)
- **Preconditions:** 
   1. The Administrator is logged in and the moderation queue contains an item.
- **Main Success Flow:** 
   1. The Administrator opens the moderation queue.
   2. The Administrator opens an item.
   3. The system shows the content, its context, and the reason for the flag.
   4. The Administrator selects Approve or Remove and enters a reason for a removal.
   5. The system applies the decision and notifies the author.
   6. The system logs the decision and updates the queue.
- **Alternative Flows:** 
   1. At step 4, the item is an unfounded user report; the Administrator dismisses it and the system notifies the reporter.
   2. At step 2, the item is an appeal; the system shows the original decision and the author’s explanation, and the Administrator upholds or reverses it.
- **Exception Flows:** 
   1. At step 5, another Administrator has already handled the item; the system informs the Administrator and refreshes the queue.
   2. At step 5, saving fails; the system shows an error and leaves the item in the queue.
- **Postconditions:** 
   1. The item has a recorded decision, the author is notified, and the item has left the queue.

![Figure 4.15: Sequence diagram: moderate and review flagged content (UC-09, Section 4.9)](media/srs-fig-4-15.png)

Figure 4.15: Sequence diagram: moderate and review flagged content (UC-09, Section 4.9)

![Figure 4.16: Activity diagram: content moderation and appeal (UC-09, Section 4.9)](media/srs-fig-4-16.png)

Figure 4.16: Activity diagram: content moderation and appeal (UC-09, Section 4.9)

### 4.9.3 Functional Requirements

**FR-095:** The system shall screen posts, messages, and uploaded resources for abuse, harassment, and spam before or shortly after publication.

**FR-096:** The system shall flag content that likely violates academic-integrity rules, including requests to complete graded work.

**FR-097:** The system shall place flagged items in an Administrator queue with the reason for the flag and shall withhold flagged content from other users pending a decision.

**FR-098:** The system shall require a human Administrator to make the final decision on every flagged item.

**FR-099:** The system shall allow an Administrator to approve, remove, or dismiss an item and shall require a reason for a removal.

**FR-100:** The system shall notify the author of each decision, including the reason for a removal.

**FR-101:** The system shall allow an author to appeal a removal and shall present the appeal to an Administrator.

**FR-102:** The system shall allow users to report posts, messages, resources, and users with a reason, accepting at most one report per user per item.

**FR-103:** The system shall allow a user to block another user.

**FR-104:** The system shall record every moderation decision in a moderation log.

**FR-105:** The system shall apply a fallback handling when the moderation service is unavailable and record that screening is pending.

**FR-106:** The system shall present community guidelines that users can read before posting. \[Inferred\]

## 4.10 Administration and User Management

### 4.10.1 Description and Priority

Administrators search for users, suspend and reactivate accounts, change roles, verify Peer Mentor credentials, remove or lock content, and review an audit log of administrative actions. Community management is specified in 4.2 and moderation queue handling in 4.9.

**User roles:** Administrator. Peer Mentors take part in verification.

**Priority:** High. Administrators are required to verify mentors and to keep the platform safe and controlled.

### 4.10.2 Stimulus/Response Sequences

**Table 30: Stimulus and response sequences, Administration and User Management**

| **Stimulus (User Action)** | **Response (System Behaviour)** |
|---|---|
| An Administrator searches for a user. | The system lists matching accounts with role and status. |
| An Administrator suspends a user with a reason. | The system blocks login, ends active sessions, notifies the user, and logs the action. |
| An Administrator reactivates a user. | The system restores access, notifies the user, and logs the action. |
| An Administrator approves a mentor verification request. | The system marks the mentor as verified, makes the mentor discoverable, and notifies the mentor. |
| An Administrator rejects a request or asks for more information. | The system notifies the mentor with the reason and allows resubmission. |
| An Administrator removes or locks content. | The system applies the action, notifies the author with the reason, and logs it. |
| A non-Administrator opens an administrator page. | The system denies access and records the attempt. |
| An Administrator tries to suspend their own account or the last Administrator. | The system prevents the action and shows a message. |

#### Use Case Description

**Table 31: Use case UC-10, Administration and User Management**

- **Use Case ID:** UC-10
- **Use Case Name:** Verify a Peer Mentor
- **Primary Actor:** Administrator
- **Secondary Actors:** Peer Mentor
- **Preconditions:** 
   1. The Administrator is logged in and a mentor has submitted a verification request.
- **Main Success Flow:** 
   1. The Administrator opens the verification queue and selects a request.
   2. The system shows the mentor’s profile and credentials.
   3. The Administrator reviews them and selects Approve.
   4. The system marks the mentor as verified and makes the mentor discoverable.
   5. The system notifies the mentor and logs the decision.
- **Alternative Flows:** 
   1. At step 3, the Administrator rejects the request with a reason or asks for more information; the system notifies the mentor, who may resubmit.
- **Exception Flows:** 
   1. At step 2, the credentials cannot be opened; the Administrator asks for a new submission.
   2. At step 4, saving fails; the system shows an error and keeps the request pending.
- **Postconditions:** 
   1. The request has a recorded outcome and an approved mentor is verified and discoverable.

![Figure 4.17: Activity diagram: manage user accounts (Section 4.10)](media/srs-fig-4-17.png)

Figure 4.17: Activity diagram: manage user accounts (Section 4.10)

### 4.10.3 Functional Requirements

**FR-107:** The system shall allow Administrators to search for users by name and email address.

**FR-108:** The system shall allow Administrators to suspend and reactivate accounts, require a reason for a suspension, and end the user’s active sessions when suspended.

**FR-109:** The system shall allow Administrators to change a user’s role.

**FR-110:** The system shall present pending verification requests to Administrators in a verification queue.

**FR-111:** The system shall allow an Administrator to approve, reject, or request more information on a verification request, requiring a reason for a rejection, and shall mark a user as verified on approval.

**FR-112:** The system shall allow Administrators to remove or lock content that violates the community guidelines and shall notify the author with the reason.

**FR-113:** The system shall prevent an Administrator from suspending their own account or the last Administrator account.

**FR-114:** The system shall record every administrative action in an audit log containing the administrator, action, affected item, and time, and allow the log to be filtered by date, user, and action.

**FR-115:** The system shall restrict administrator functions to users with the Administrator role.

# 5. Other Nonfunctional Requirements

These requirements apply across the features in Section 4 for Students, Peer Mentors, and Administrators. Nonfunctional requirements are numbered NFR-n and business rules BR-n. Unless stated otherwise, targets are measured on a current desktop browser over a 10 Mbps connection with up to 200 concurrent users (NFR-6); “95% of requests” means the 95th percentile of at least 100 test requests.

## 5.1 Performance Requirements

**Table 32: Performance requirements**

| **ID** | **Requirement** | **Justification** | **Priority** |
|---|---|---|---|
| **NFR-1** | Main content of a page shall be displayed within 3 seconds for 95% of page views. | Common usability threshold for interactive web pages. | **High** |
| **NFR-2** | Standard operations (login, post a question or answer, join a community, save a profile) shall complete within 2 seconds for 95% of requests. | Keeps frequent actions responsive. | **High** |
| **NFR-3** | Search (FR-032) shall return ranked results within 3 seconds for 95% of queries; keyword fallback (FR-040) shall meet the same limit. | Fast retrieval of existing answers is a core proposal goal. | **Medium** |
| **NFR-4** | An AI-generated summary (FR-034) shall be displayed within 15 seconds for 90% of requests; a request exceeding 30 seconds shall be cancelled and the user informed. | Depends on an external AI provider; the limit avoids indefinite waiting. | **Medium** |
| **NFR-5** | Messages (FR-077) shall reach online recipients within 1 second for 95% of messages. | Chat is perceived as real-time at about 1 second. | **Medium** |
| **NFR-6** | The system shall support 200 concurrent logged-in users and 2,000 registered users while meeting NFR-1 to NFR-5. | Expected size of a single-university pilot. | **Medium** |
| **NFR-7** | An upload of a 25 MB file shall complete within 60 seconds, and moderation screening (FR-095) shall finish within 30 seconds for 95% of items, otherwise FR-105 applies. | Prevents long waits for contributors and delayed publication. | **Medium** |
| **NFR-8** | A study session room (FR-063) shall be joined within 10 seconds and support at least 8 simultaneous participants. | Typical study group size; relies on the third-party voice/video service. | **Low** |

## 5.2 Safety Requirements

As a web application, EduConnect has no physical hazards; safety means protecting users from harmful content and misleading AI output, and data from loss.

**Table 33: Safety requirements**

| **ID** | **Requirement** | **Justification** | **Priority** |
|---|---|---|---|
| **NFR-9** | Content flagged by moderation shall be withheld from other users until an Administrator decides (FR-097), and every flagged item shall be reviewed within 48 hours. | Limits exposure to abuse and academic-integrity violations. | **High** |
| **NFR-10** | 100% of AI-generated output shall be labelled as such and shall never be applied as a final decision without an Administrator or the user (FR-035, FR-098); graded-assignment solutions shall not be generated (FR-037). | AI can be wrong; people stay accountable. | **High** |
| **NFR-11** | Automated daily backups of the database and uploaded files shall be kept for 7 days, with a restoration test completed before release. | Limits data loss to at most 24 hours. | **Medium** |
| **NFR-12** | If the AI, moderation, or voice/video service fails, login, Q&A, resources, and messaging shall remain available and the user shall see a plain-language message without technical details (FR-040, FR-105). | Prevents a single failing component from stopping the platform. | **High** |

## 5.3 Security Requirements

**Table 34: Security requirements**

| **ID** | **Requirement** | **Justification** | **Priority** |
|---|---|---|---|
| **NFR-13** | All client–server communication shall use HTTPS (TLS 1.2 or higher), and plain HTTP requests shall be redirected to HTTPS. | Protects credentials and messages in transit. | **High** |
| **NFR-14** | Passwords shall be stored using a salted adaptive hash (bcrypt or Argon2), be at least 8 characters, and never appear in logs or responses (FR-002, FR-010). | Limits damage if the database is exposed. | **High** |
| **NFR-15** | Sessions shall expire after 30 minutes of inactivity (FR-008); login shall be blocked for 15 minutes after 5 consecutive failed attempts (FR-006); verification links shall expire after 24 hours and reset links after 1 hour (FR-003, FR-009). | Reduces account takeover risk. | **High** |
| **NFR-16** | Role-based access (FR-011, FR-115) shall be enforced on the server for 100% of protected endpoints; testing each endpoint with each role shall show no unauthorised access. | Hiding interface elements alone does not protect data. | **High** |
| **NFR-17** | All inputs shall be validated on the server, and a pre-release scan with OWASP ZAP (or equivalent) shall report no high or critical findings for injection or cross-site scripting. | Addresses the most common web attacks. | **High** |
| **NFR-18** | Uploaded files shall be checked for type and size (FR-044), stored in private storage, and served only to authenticated users (FR-050). | Prevents unauthorised download and harmful files. | **High** |
| **NFR-19** | Personal data shall be shared only according to the user’s profile visibility settings (FR-016); external AI providers shall receive only the minimum content with personal identifiers removed (FR-042); and an account deletion request (FR-017) shall be completed within 30 days. | Supports user privacy and data minimisation. | **High** |
| **NFR-20** | Administrative actions and moderation decisions shall be recorded with user, action, item, and time (FR-104, FR-114), retained for at least 1 year, and not editable through the application. | Provides accountability and supports appeals. | **Medium** |

## 5.4 Software Quality Attributes

Only relevant attributes are specified. Security (5.3), reliability, and usability are the priority attributes: the platform holds student data, must be dependable in term time, and relies on voluntary participation.

**Table 35: Software quality attributes**

| **ID** | **Attribute** | **Requirement** | **Priority** |
|---|---|---|---|
| **NFR-21** | Availability | The system shall be available at least 99% of each month during the academic term, excluding planned maintenance announced 24 hours in advance. | High |
| **NFR-22** | Reliability | Fewer than 1% of requests shall return a server error, and no committed question, answer, resource, or message shall be lost. | High |
| **NFR-23** | Usability | At least 80% of at least 10 test participants shall complete registration and joining a community within 5 minutes without help, with a System Usability Scale score of at least 70. | High |
| **NFR-24** | Accessibility and compatibility | Main flows shall work on the latest two versions of Chrome, Edge, Firefox, and Safari, with layouts from 360 px width, WCAG 2.1 AA colour contrast, and keyboard operation for registration, login, and Q&A. | Medium |
| **NFR-25** | Maintainability and portability | Features shall be separate modules with at least 70% automated test coverage of business logic, and a documented deployment shall let a developer set up a clean environment within 2 hours. | Medium |

## 5.5 Business Rules

These rules govern user roles and system operations and follow the functional requirements in Section 4.

**Table 36: Business rules**

| **ID** | **Applies to** | **Rule** |
|---|---|---|
| **BR-1** | All users | An account becomes active only after email verification (FR-003); only Student or Peer Mentor can be chosen at registration. Student verification is planned for a later release (FR-004). |
| **BR-2** | Student | A student may post, answer, and upload only in communities they have joined (FR-022), and may not request completed graded work (FR-037, FR-096). |
| **BR-3** | Student | A student may not vote on their own content; points are not awarded for own content or twice for one contribution, and are reversed if content is removed (FR-091, FR-092). |
| **BR-4** | Student | A student may rate a mentor only after an accepted mentorship and may have one pending request per mentor and course (FR-070, FR-075). |
| **BR-5** | Peer Mentor | Mentorship is free of charge; the system processes no payments or fees (FR-090). |
| **BR-6** | Peer Mentor | Only mentors verified by an Administrator appear in mentor search (FR-067); an unanswered request expires after 72 hours (FR-072). |
| **BR-7** | Administrator | Every flagged item requires a final human decision, and a removal or suspension requires a recorded reason sent to the user (FR-098, FR-099, FR-108). |
| **BR-8** | Administrator | An Administrator cannot suspend their own account or the last Administrator account, and every administrative action is logged (FR-113, FR-114). |
| **BR-9** | Study groups | Group names are unique within a course, private group content is visible only to members, and sessions cannot start in the past (FR-053, FR-060, FR-061). |
| **BR-10** | AI services | Each user is limited to 50 AI-assisted requests per day (FR-040). |

# 6. Other Requirements

This section specifies database, legal, internationalisation, and reuse requirements that are not covered in Sections 4 and 5. Requirements continue the NFR numbering of Section 5. Values marked \[TBD-n\] are listed in Appendix B.

## 6.1 Database Requirements

The database is PostgreSQL with the pgvector extension, hosted on Supabase; development uses a local PostgreSQL instance with pgvector (TBD-8). The following requirements apply to it.

**Table 37: Database requirements**

| **ID** | **Requirement** | **Basis** |
|---|---|---|
| **NFR-26** | The database shall enforce primary keys, foreign keys, mandatory fields, and uniqueness for registered email address, course code, group name within a course, and one report per user per item, so that integrity holds even if application validation is bypassed. | FR-002, FR-024, FR-053, FR-102 |
| **NFR-27** | The database shall prevent duplicate memberships, more than one vote by the same user on an answer, and a second pending mentorship request to the same mentor for the same course. | FR-019, FR-070 |
| **NFR-28** | Operations that change several records (accepting an answer, awarding or reversing points, recording a moderation decision with its log entry) shall be atomic: either all changes are stored or none. | FR-091, FR-092, FR-104 |
| **NFR-29** | Under two simultaneous identical requests (for example, joining a community or awarding points), the system shall store only one result; this shall be verified by a concurrency test before release. | FR-019, FR-091 |
| **NFR-30** | Content of a user who leaves a community or whose account is deleted shall remain linked to a valid record, so that no question or answer is left without an author reference. | FR-017, FR-019 |
| **NFR-31** | Fields used for search and filtering (course, content type, tags, mentor availability) shall be indexed, and NFR-3 shall be met with a test dataset of at least 2,000 users and 10,000 questions and answers. | FR-032, FR-068 |
| **NFR-32** | The database shall be reachable only from the application server through an account with the minimum required privileges and shall not be exposed to the public internet. | NFR-13 to NFR-20 |
| **NFR-33** | Database backups shall follow NFR-11, shall include uploaded files, and shall be stored separately from the primary server. | NFR-11 |
| **NFR-34** | Personal data shall be removed within 30 days of a deletion request (NFR-19) and backups containing it shall expire within the 7-day backup cycle; moderation and audit records shall be retained for 1 year (NFR-20); other retention periods are \[TBD-9\]. | FR-017, NFR-19, NFR-20 |

## 6.2 Legal and Licensing Requirements

**Table 38: Legal and licensing requirements**

| **ID** | **Requirement** | **Basis** |
|---|---|---|
| **NFR-35** | A visitor shall accept the Terms of Use and the Privacy Policy before an account is created, and the system shall record the accepted version and time. | FR-001 |
| **NFR-36** | The Privacy Policy shall state which personal data is collected (name, email address, university details, profile, content, attendance), the purpose, retention, and sharing with external AI and voice/video services, and shall be reachable from every page. | FR-012, FR-042 |
| **NFR-37** | Users shall be informed that content may be processed by external AI services, with the minimum content sent and personal identifiers removed where possible. | FR-035, FR-042 |
| **NFR-38** | The system shall let users view and edit their profile data, control its visibility, and request deletion, in line with applicable data protection law and the host university’s policies. | FR-012, FR-016, FR-017 |
| **NFR-39** | An uploader shall confirm before publishing that they may share the file; authors shall keep the rights to their content and grant the platform only the permission needed to store and display it; reported infringing content shall be reviewed and removed by an Administrator. | FR-043, FR-102, FR-112 |
| **NFR-40** | Every third-party library, framework, and service shall have a licence that permits use in an academic project (for example MIT, BSD, or Apache 2.0); components under copyleft licences shall be used only after supervisor approval. | FR-063 |
| **NFR-41** | A list of third-party components with name, version, and licence shall be maintained in the project documentation and checked before final submission. | — |
| **NFR-42** | The system shall be used within the terms and usage limits of external AI and voice/video providers, and service credentials shall not be shared or published. | FR-040, FR-063 |

## 6.3 Internationalisation

The project scope serves university students and defines no multilingual features. Language support is therefore limited as follows.

**Table 39: Internationalisation requirements**

| **ID** | **Requirement** | **Basis** |
|---|---|---|
| **NFR-43** | The user interface, notifications, and system messages shall be in English only in the first release. | Scope (Section 4) |
| **NFR-44** | The system shall use UTF-8 encoding throughout so that names and posts written in other scripts, such as Urdu, are stored and displayed correctly. | FR-012, FR-025 |
| **NFR-45** | User-facing text shall be kept in a central resource file rather than embedded in code, so that a translation can be added later without changing feature logic. | — |
| **NFR-46** | Session times shall be stored in UTC and shown in the user’s local time zone. Additional interface languages, right-to-left layouts, and AI search quality in languages other than English are outside the first release. | FR-061 |

## 6.4 Reuse Objectives

**Table 40: Reuse requirements**

| **ID** | **Requirement** | **Basis** |
|---|---|---|
| **NFR-47** | Each feature of Section 4 (for example authentication, Q&A, resources, messaging, moderation) shall be implemented as a separate module with a documented interface, and modules shall not read each other’s data directly. | Section 4 |
| **NFR-48** | The server functions used by the web client shall be exposed through a documented API with a consistent error format, so that another client could reuse them without changes to the server. | — |
| **NFR-49** | AI services, content moderation, and voice/video shall be accessed through replaceable interfaces, so that changing the provider (see TBD-2 and TBD-8) affects only the interface module. | FR-040, FR-063, FR-105 |
| **NFR-50** | Shared rules (password policy, file limits, input validation) and common interface components (forms, tables, notifications, error messages) shall be defined once and used by all features. | FR-002, FR-044 |
| **NFR-51** | Established libraries and services shall be preferred to custom code for authentication, password hashing, and voice/video. | NFR-14, FR-063 |

# Appendix A: Glossary

**Table 41: Glossary**

| **Term** | **Definition** |
|---|---|
| **Accepted answer** | The answer that a question’s author marks as accepted (FR-027). |
| **Administrator** | User role that manages users, communities, and verification, and also acts as moderator. |
| **AI services** | Supporting component for search, summaries, tagging, and moderation; it never makes final decisions. |
| **API** | Application Programming Interface; the defined way in which software parts exchange data. |
| **Audit log** | Record of administrative actions with administrator, action, item, and time (FR-114). |
| **BR** | Business rule identifier (BR-n), Section 5.5. |
| **Course community** | Space for one course that groups its questions, resources, study groups, and mentors. |
| **FR** | Functional requirement identifier (FR-nnn), Section 4. |
| **FYP** | Final Year Project. |
| **HTTPS / TLS** | Secure web protocol and the encryption standard (Transport Layer Security) it uses. |
| **Jitsi Meet / WebRTC** | Jitsi Meet is the third-party service for voice and video in session rooms; it uses WebRTC to carry audio and video. |
| **Keyword search** | Text-matching search used when the AI service is unavailable. |
| **Mentorship request** | A student’s request for guidance from a Peer Mentor on a course or topic. |
| **Moderation** | Screening of content and handling of reports; a human Administrator decides on flagged items. |
| **Moderation queue** | List of flagged items awaiting an Administrator’s decision. |
| **NFR** | Nonfunctional requirement identifier (NFR-n), Sections 5 and 6. |
| **OWASP ZAP** | Open-source tool for scanning web applications for security weaknesses. |
| **Peer Mentor** | User who gives free academic guidance and can use all Student functions; listed in search only when verified. |
| **Presence** | Indicator showing whether a user is online; users may hide it (FR-080). |
| **RBAC** | Role-based access control; permissions depend on the user’s role. |
| **Reputation points** | Points awarded for contributions that unlock privileges (FR-087, FR-089). |
| **Resource** | Academic file (document, PDF, image, or video) shared in a course community. |
| **Semantic search** | Search by meaning rather than exact words, used across questions, answers, and resources. |
| **Session room** | Online space for a study session with text chat and voice/video. |
| **SRS** | Software Requirements Specification. |
| **Student** | Registered user who joins communities, asks and answers questions, and uses groups and mentors. |
| **Study group** | Group within a course with shared goals, tasks, chat, and sessions. |
| **SUS** | System Usability Scale; a standard questionnaire that scores usability from 0 to 100. |
| **UC** | Use case identifier (UC-nn), Section 4. |
| **UTC / UTF-8** | Coordinated Universal Time; a character encoding that supports all common scripts. |
| **Verified badge** | Mark shown on answers verified by a Peer Mentor or Administrator (FR-028). |
| **Visitor** | Unregistered user who can only register or log in. |
| **WCAG 2.1 AA** | Web Content Accessibility Guidelines, version 2.1, conformance level AA. |
| **95th percentile** | Value met by 95% of measurements; used for response-time targets. |

# Appendix B: To Be Determined List

The following decisions remain open. The current assumption is used in this SRS until the item is resolved.

**Table 42: To be determined list**

| **ID** | **Unresolved item** | **Reference** | **Current assumption** |
|---|---|---|---|
| **TBD-1** | Method of confirming a user’s university affiliation | FR-004, BR-1 | Resolved: email and password only; student verification is deferred to a later release. |
| **TBD-2** | Voice and video solution for session rooms | FR-063 | Resolved: Jitsi Meet. |
| **TBD-3** | Mentor response period before a request expires | FR-072, BR-6 | Resolved: 72 hours. |
| **TBD-4** | Accepted file formats and maximum file sizes for resources, attachments, and profile pictures | FR-012, FR-044, NFR-7 | Resolved: PDF, DOCX, PPTX, TXT, JPG, PNG, and MP4, up to 25 MB; profile pictures are JPG or PNG. |
| **TBD-5** | Maximum message length and question length limits | FR-025, FR-078 | Resolved: title 5–200, question description 20,000, message 2,000, and biography 1,000 characters. |
| **TBD-6** | Limit of AI-assisted requests per user per period | FR-040, BR-10 | Resolved: 50 requests per user per day. |
| **TBD-7** | Values for failed-login limit and inactivity timeout | FR-006, FR-008, NFR-15 | Resolved: 5 attempts; 30 minutes. |
| **TBD-8** | Hosting platform, and AI and moderation service providers | FR-042, FR-105, Section 6.1 | Resolved: Vercel (web client), Render (backend), Supabase (database and file storage), Gemini API (AI and moderation), and Resend (email). |
| **TBD-9** | Retention periods for user content and messages after account deletion or community exit | FR-017, FR-019, Section 6.1 | Personal data removed in 30 days; logs kept 1 year. |
| **TBD-10** | Confirmation of community guidelines content and approval | FR-106 | Guidelines shown before posting. |

# Appendix C: Requirements Traceability Matrix

Table 43 traces every functional requirement to its feature section, use case, the SDS subsystem that implements it, the screens of Section 3.1 that show it, and the test cases of the EduConnect Test Plan that verify it. A dash in the test column marks a requirement outside the Minimum Viable Solution; its test cases are added to the Test Plan when the feature is scheduled. Table 44 traces the nonfunctional requirements that the Test Plan verifies in the current phase; each NFR table in Sections 5 and 6 already names the functional requirements it relates to.

**Table 43: Functional Requirements Traceability**

| **FR** | **Feature** | **Use case** | **SDS subsystem** | **Screens** | **Test cases** |
|---|---|---|---|---|---|
| **FR-001** | 4.1 | UC-01 | SS-1 | S-02 | TC-01, TC-02 |
| **FR-002** | 4.1 | UC-01 | SS-1 | S-02 | TC-01, TC-03 |
| **FR-003** | 4.1 | UC-01 | SS-1 | S-02 | — |
| **FR-004** | 4.1 | UC-01 | SS-1 | — | — |
| **FR-005** | 4.1 | UC-01 | SS-1 | S-05 | TC-04 |
| **FR-006** | 4.1 | UC-01 | SS-1 | S-05 | TC-05 |
| **FR-007** | 4.1 | UC-01 | SS-1 | S-05 | TC-06 |
| **FR-008** | 4.1 | UC-01 | SS-1 | S-05 | TC-07 |
| **FR-009** | 4.1 | UC-01 | SS-1 | S-05 | TC-08 |
| **FR-010** | 4.1 | UC-01 | SS-1 | S-02 | TC-04 |
| **FR-011** | 4.1 | UC-01 | SS-1 | — | TC-09 |
| **FR-012** | 4.1 | UC-01 | SS-1 | — | — |
| **FR-013** | 4.1 | UC-01 | SS-1 | — | — |
| **FR-014** | 4.1 | UC-01 | SS-1 | S-39 | — |
| **FR-015** | 4.1 | UC-01 | SS-1 | — | — |
| **FR-016** | 4.1 | UC-01 | SS-1 | — | — |
| **FR-017** | 4.1 | UC-01 | SS-1 | — | — |
| **FR-018** | 4.2 | UC-02 | SS-2 | S-17 | TC-11 |
| **FR-019** | 4.2 | UC-02 | SS-2 | S-17, S-18 | TC-12 |
| **FR-020** | 4.2 | UC-02 | SS-2 | S-14, S-17 | TC-14 |
| **FR-021** | 4.2 | UC-02 | SS-2 | S-18 | — |
| **FR-022** | 4.2 | UC-02 | SS-2 | S-18 | TC-15 |
| **FR-023** | 4.2 | UC-02 | SS-2 | S-17 | — |
| **FR-024** | 4.2 | UC-02 | SS-2 | S-47 | TC-10 |
| **FR-025** | 4.3 | UC-03 | SS-2 | S-21 | TC-16 |
| **FR-026** | 4.3 | UC-03 | SS-2 | S-22 | TC-17 |
| **FR-027** | 4.3 | UC-03 | SS-2 | S-22 | TC-18 |
| **FR-028** | 4.3 | UC-03 | SS-2 | S-22 | — |
| **FR-029** | 4.3 | UC-03 | SS-2 | S-22 | TC-19 |
| **FR-030** | 4.3 | UC-03 | SS-2 | S-23 | TC-20 |
| **FR-031** | 4.3 | UC-03 | SS-2, SS-9 | S-21, S-22, S-23 | — |
| **FR-032** | 4.3 | UC-03 | SS-6 | S-14, S-15, S-16 | TC-21 |
| **FR-033** | 4.3 | UC-03 | SS-6 | S-21 | — |
| **FR-034** | 4.3 | UC-03 | SS-6 | S-15, S-22 | — |
| **FR-035** | 4.3 | UC-03 | SS-6 | S-15, S-22, S-30 | — |
| **FR-036** | 4.3 | UC-03 | SS-6 | S-14, S-16 | — |
| **FR-037** | 4.3 | UC-03 | SS-6 | — | — |
| **FR-038** | 4.3 | UC-03 | SS-6 | S-21 | — |
| **FR-039** | 4.3 | UC-03 | SS-6 | S-15 | TC-22 |
| **FR-040** | 4.3 | UC-03 | SS-6 | S-15 | TC-23 |
| **FR-041** | 4.3 | UC-03 | SS-6 | S-22 | — |
| **FR-042** | 4.3 | UC-03 | SS-6 | — | TC-24 |
| **FR-043** | 4.4 | UC-04 | SS-3 | S-25 | TC-26 |
| **FR-044** | 4.4 | UC-04 | SS-3 | S-21, S-25 | TC-27 |
| **FR-045** | 4.4 | UC-04 | SS-3 | S-25 | TC-28 |
| **FR-046** | 4.4 | UC-04 | SS-3, SS-9 | S-25 | — |
| **FR-047** | 4.4 | UC-04 | SS-3, SS-6 | S-25 | — |
| **FR-048** | 4.4 | UC-04 | SS-3 | — | TC-29 |
| **FR-049** | 4.4 | UC-04 | SS-3, SS-6 | — | — |
| **FR-050** | 4.4 | UC-04 | SS-3 | S-15 | TC-30 |
| **FR-051** | 4.4 | UC-04 | SS-3 | — | TC-31 |
| **FR-052** | 4.4 | UC-04 | SS-3 | S-25 | — |
| **FR-053** | 4.5 | UC-05 | SS-4 | — | — |
| **FR-054** | 4.5 | UC-05 | SS-4 | — | — |
| **FR-055** | 4.5 | UC-05 | SS-4 | — | — |
| **FR-056** | 4.5 | UC-05 | SS-4 | — | — |
| **FR-057** | 4.5 | UC-05 | SS-4 | S-30 | — |
| **FR-058** | 4.5 | UC-05 | SS-4 | S-30 | — |
| **FR-059** | 4.5 | UC-05 | SS-4 | S-30 | — |
| **FR-060** | 4.5 | UC-05 | SS-4 | — | — |
| **FR-061** | 4.5 | UC-05 | SS-4 | S-32 | — |
| **FR-062** | 4.5 | UC-05 | SS-4 | S-32 | — |
| **FR-063** | 4.5 | UC-05 | SS-4 | S-33 | — |
| **FR-064** | 4.5 | UC-05 | SS-4 | S-33 | — |
| **FR-065** | 4.5 | UC-05 | SS-4 | S-33 | — |
| **FR-066** | 4.5 | UC-05 | SS-4 | S-33 | — |
| **FR-067** | 4.6 | UC-06 | SS-5 | S-35 | — |
| **FR-068** | 4.6 | UC-06 | SS-5 | S-35 | — |
| **FR-069** | 4.6 | UC-06 | SS-5 | S-35 | — |
| **FR-070** | 4.6 | UC-06 | SS-5 | S-37 | — |
| **FR-071** | 4.6 | UC-06 | SS-5 | S-37, S-39 | — |
| **FR-072** | 4.6 | UC-06 | SS-5 | S-37, S-39 | — |
| **FR-073** | 4.6 | UC-06 | SS-5 | S-39 | — |
| **FR-074** | 4.6 | UC-06 | SS-5 | S-37 | — |
| **FR-075** | 4.6 | UC-06 | SS-5 | — | — |
| **FR-076** | 4.6 | UC-06 | SS-5 | S-39 | — |
| **FR-077** | 4.7 | UC-07 | SS-7 | S-40 | — |
| **FR-078** | 4.7 | UC-07 | SS-7 | S-40 | — |
| **FR-079** | 4.7 | UC-07 | SS-7 | S-40 | — |
| **FR-080** | 4.7 | UC-07 | SS-7 | S-40 | — |
| **FR-081** | 4.7 | UC-07 | SS-7 | S-40 | — |
| **FR-082** | 4.7 | UC-07 | SS-7 | S-40 | — |
| **FR-083** | 4.7 | UC-07 | SS-7 | S-40 | — |
| **FR-084** | 4.7 | UC-07 | SS-7 | — | — |
| **FR-085** | 4.7 | UC-07 | SS-7 | — | — |
| **FR-086** | 4.7 | UC-07 | SS-7 | S-14 | — |
| **FR-087** | 4.8 | UC-08 | SS-8 | S-42 | — |
| **FR-088** | 4.8 | UC-08 | SS-8 | S-42 | — |
| **FR-089** | 4.8 | UC-08 | SS-8 | S-42 | — |
| **FR-090** | 4.8 | UC-08 | SS-8 | — | — |
| **FR-091** | 4.8 | UC-08 | SS-8 | — | — |
| **FR-092** | 4.8 | UC-08 | SS-8 | — | — |
| **FR-093** | 4.8 | UC-08 | SS-8 | S-35 | — |
| **FR-094** | 4.8 | UC-08 | SS-8 | — | — |
| **FR-095** | 4.9 | UC-09 | SS-9 | — | — |
| **FR-096** | 4.9 | UC-09 | SS-9 | — | — |
| **FR-097** | 4.9 | UC-09 | SS-9 | S-23, S-43, S-45 | — |
| **FR-098** | 4.9 | UC-09 | SS-9 | S-45 | — |
| **FR-099** | 4.9 | UC-09 | SS-9 | S-45 | — |
| **FR-100** | 4.9 | UC-09 | SS-9 | S-23, S-45 | — |
| **FR-101** | 4.9 | UC-09 | SS-9 | S-45 | — |
| **FR-102** | 4.9 | UC-09 | SS-9 | S-22, S-43 | — |
| **FR-103** | 4.9 | UC-09 | SS-9 | — | — |
| **FR-104** | 4.9 | UC-09 | SS-9 | S-45 | — |
| **FR-105** | 4.9 | UC-09 | SS-9 | — | — |
| **FR-106** | 4.9 | UC-09 | SS-9 | S-21 | — |
| **FR-107** | 4.10 | UC-10 | SS-9 | S-47 | — |
| **FR-108** | 4.10 | UC-10 | SS-9, SS-1 | S-47 | — |
| **FR-109** | 4.10 | UC-10 | SS-9 | S-47 | — |
| **FR-110** | 4.10 | UC-10 | SS-9 | S-46 | — |
| **FR-111** | 4.10 | UC-10 | SS-9 | S-46 | — |
| **FR-112** | 4.10 | UC-10 | SS-9 | — | — |
| **FR-113** | 4.10 | UC-10 | SS-9 | S-47 | — |
| **FR-114** | 4.10 | UC-10 | SS-9 | S-46, S-47 | — |
| **FR-115** | 4.10 | UC-10 | SS-9, SS-1 | — | — |
| **FR-116** | 4.5 | UC-05 | SS-4 | — | — |
| **FR-117** | 4.3 | UC-03 | SS-2 | S-22 | — |

**Table 44: Nonfunctional Requirements Verified in the Current Test Plan**

| **NFR** | **Test cases** |
|---|---|
| **NFR-1** | TC-34 |
| **NFR-2** | TC-25 |
| **NFR-3** | TC-34 |
| **NFR-7** | TC-25 |
| **NFR-12** | TC-23 |
| **NFR-13** | TC-35 |
| **NFR-14** | TC-03, TC-04 |
| **NFR-15** | TC-05, TC-07, TC-08 |
| **NFR-16** | TC-09 |
| **NFR-17** | TC-36 |
| **NFR-18** | TC-27, TC-30 |
| **NFR-24** | TC-33 |
| **NFR-25** | TC-37 |
| **NFR-26** | TC-10, TC-37 |
| **NFR-27** | TC-12, TC-19 |
| **NFR-29** | TC-13 |
| **NFR-30** | TC-12 |
