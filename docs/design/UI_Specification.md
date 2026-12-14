# EduConnect UI Specification

The screen images are high-fidelity designs from the project’s Figma file. All names, courses, and figures shown on them are sample data. Yellow “TBD” boxes are design notes and are not part of the interface; where a note differs from this document, the document applies.

## Public pages
A visitor can register and log in. These pages have no main navigation; the header and footer link to login, registration, the Terms of Use, the Privacy Policy, and the community guidelines.

### S-02 Register (UC-01)
Images: screens/S-02_Register_Desktop_Default.png, screens/S-02_Register_Mobile_Default.png
- Objects: Name, email, and password fields; password strength indicator; role choice (Student or Peer Mentor); acceptance checkbox; Create account button.
- User actions: Enter details, choose a role, accept the terms, create the account, or go to login.
- System response: Each invalid input gets a field-level message. A valid form creates an inactive account and sends a verification link by email.
- Requirements: FR-001 to FR-003, FR-010; NFR-14, NFR-35

### S-05 Log in (UC-01)
Images: screens/S-05_Log-in_Mobile_Default.png
- Objects: Email and password fields, show or hide password control, Forgot password link, Log in button, link to registration.
- User actions: Enter credentials and log in, reset a forgotten password, or go to registration.
- System response: Success opens Home. A failed attempt shows one generic message that does not say which field was wrong; after 5 consecutive failures login is blocked for 15 minutes. A suspended account is shown a suspension message.
- Requirements: FR-005 to FR-009; NFR-15

## Learning workspace
Students and Peer Mentors work in one layout: a top bar with search and a notification indicator, and a main navigation that is a sidebar on desktop and a bottom bar with a menu on mobile.

### S-14 Home (UC-03)
Images: screens/S-14_Home_Desktop_Default.png, screens/S-14_Home_Mobile_Default.png
- Objects: Search box, course chips, unanswered questions, upcoming session card, suggested mentor, and suggested study group.
- User actions: Search, open a course or question, join a session, request mentorship, or ask to join a group.
- System response: Lists show only the courses of the user. Each card opens the related page.
- Requirements: FR-020, FR-032, FR-036, FR-086

### S-17 Browse communities (UC-02)
Images: screens/S-17_Browse-communities_Desktop_Default.png
- Objects: Search field for course name or code; community cards with member and question counts; Join or Open button; link to request a community.
- User actions: Search, join or open a community, or request a missing one.
- System response: Joining adds the course to My Courses. A request is sent to Administrators.
- Requirements: FR-018 to FR-020, FR-023

### S-18 Community home (UC-02)
Images: screens/S-18_Community-home_Desktop_Default.png
- Objects: Community title and membership, Leave community button, Ask a question button, tabs for Q&A, resources, and groups, link to mentors, question cards.
- User actions: Ask a question, switch tabs, open a question, or leave the community.
- System response: Only members can post. Leaving asks for confirmation and keeps earlier content.
- Requirements: FR-019, FR-021, FR-022

### S-15 Search results (UC-03)
Images: screens/S-15_Search-results_Desktop_Default.png
- Objects: Search field, course and type filters, Summarise results button, result cards for questions, resources, and groups, page controls.
- User actions: Refine the query, filter, open or download a result, or ask for a summary.
- System response: Results are ranked by meaning and exclude held and removed content. A summary is labelled as AI-generated and links to its sources.
- Requirements: FR-032, FR-034, FR-035, FR-039, FR-040, FR-050

### S-16 No results (UC-03)
Images: screens/S-16_No-results_Mobile_Empty.png
- Objects: Empty-state message, Ask this as a question button, peers who may know, and study groups.
- User actions: Post the query as a question, request mentorship, or ask to join a group.
- System response: When nothing relevant is found, people and groups for the course are suggested.
- Requirements: FR-032, FR-036

### S-21 Ask question (UC-03)
Images: screens/S-21_Ask-question_Desktop_Default.png, screens/S-21_Ask-question_Mobile_Default.png
- Objects: Guidelines link, title and description editor, attachment area, AI-suggested tags, similar threads, Post question and Cancel buttons.
- User actions: Write the question, attach files, edit tags, open a similar thread, post, or cancel.
- System response: Similar answered threads appear while typing and the draft is saved. A posted question is screened before it is shown.
- Requirements: FR-025, FR-031, FR-033, FR-038, FR-044, FR-106

### S-22 Question thread (UC-03)
Images: screens/S-22_Question-thread_Desktop_Default.png, screens/S-22_Question-thread_Mobile_Default.png
- Objects: Question, answers with vote score, accepted and mentor-verified badges, comments, AI-generated summary with source links, answer editor, Report buttons.
- User actions: Vote an answer up or down (or change or remove the vote), accept an answer, comment, answer, correct or report the summary, or report a post.
- System response: Votes update at once; members cannot vote on their own posts. A new answer is screened, and the question author is notified.
- Requirements: FR-026 to FR-029, FR-031, FR-034, FR-035, FR-041, FR-102, FR-117

### S-23 Held for review (UC-03)
Images: screens/S-23_Held-for-review_Mobile_Held.png
- Objects: Held-for-review banner and badge, the held post, Edit and Delete buttons, guidelines link.
- User actions: Edit or delete the post, or read the guidelines.
- System response: Only the author sees a held post until an Administrator decides; the author is then notified.
- Requirements: FR-030, FR-031, FR-097, FR-100

### S-25 Upload resource (UC-04)
Images: screens/S-25_Upload-resource_Mobile_Default.png
- Objects: File area with accepted types and size limit, title, topic, description, and image alternative text fields, Publish resource button.
- User actions: Choose a file, enter its details, and publish.
- System response: A progress bar is shown. A wrong type or a file over 25 MB shows an error; a failed upload can be retried without re-entering details. A similar file raises a warning. The resource is screened before publication.
- Requirements: FR-043 to FR-047, FR-052

### S-30 Goals and tasks (UC-05)
Images: screens/S-30_Goals-and-tasks_Desktop_Default.png
- Objects: Group tabs, Add goal button, goal progress bar, task list with due dates and an overdue badge, AI-extracted task suggestion.
- User actions: Add a goal, tick tasks, and add or dismiss an extracted task.
- System response: Progress updates for all members. Extracted tasks are labelled and added only when a member accepts them.
- Requirements: FR-057 to FR-059, FR-035

### S-32 Schedule session (UC-05)
Images: screens/S-32_Schedule-session_Mobile_Default.png
- Objects: Title, date and start time, and duration fields; Schedule session and Cancel buttons.
- User actions: Enter the session details and schedule it.
- System response: A start time in the past is rejected. Group members are invited and can respond.
- Requirements: FR-061, FR-062

### S-40 Messages (UC-07)
Images: screens/S-40_Messages_Desktop_Default.png
- Objects: Conversation search; lists of direct messages, course channels, and study groups with unread counts and presence; message thread and input.
- User actions: Open a conversation, read earlier messages, and send a message.
- System response: Messages are delivered in real time and marked sent or read. Unsent messages can be resent after a lost connection.
- Requirements: FR-077 to FR-083

### S-42 Reputation and privileges (UC-08)
Images: screens/S-42_Reputation-and-privileges_Mobile_Default.png
- Objects: Reputation level, points, progress bar, and privilege list marked locked or unlocked.
- User actions: Review points and what is needed for the next privilege.
- System response: A privilege unlocks when its threshold is reached and is refused below it.
- Requirements: FR-087 to FR-089

### S-43 Report content (UC-09)
Images: screens/S-43_Report-Block-Appeal_Mobile_Report.png
- Objects: Report sheet with reason choices, optional details field, Send report and Cancel buttons.
- User actions: Choose a reason, add details, and send the report.
- System response: One report per user per item is accepted and added to the moderation queue.
- Requirements: FR-102, FR-097

## Mentorship views
Students search for verified Peer Mentors and send requests; Peer Mentors answer requests and keep their availability and expertise up to date.

### S-35 Find mentors (UC-06)
Images: screens/S-35_Find-mentors_Desktop_Default.png, screens/S-35_Find-mentors_Mobile_Default.png
- Objects: Course, topic, and availability filters; ranked mentor cards with verification badge, rating, and availability; Request mentorship button.
- User actions: Filter mentors, open one, or request mentorship.
- System response: Only verified mentors are listed, ranked by match. The button is disabled when a mentor has no free slot.
- Requirements: FR-067 to FR-069, FR-093

### S-37 Request mentorship (UC-06)
Images: screens/S-37_Request-mentorship_Mobile_Default.png
- Objects: Request sheet with course, topic, and message fields; Send request and Cancel buttons.
- User actions: Describe the help needed and send the request.
- System response: The mentor is notified. A second pending request to the same mentor for the same course is rejected, and a request with no answer expires after 72 hours.
- Requirements: FR-070 to FR-072, FR-074

### S-39 Mentor hub (UC-06)
Images: screens/S-39_Mentor-hub_Desktop_Default.png
- Objects: Incoming request card with time left, Accept and Decline buttons, weekly availability grid, expertise tags, Save changes button.
- User actions: Accept or decline requests and edit availability and expertise.
- System response: The student is notified of the decision; acceptance opens a conversation.
- Requirements: FR-014, FR-071 to FR-073, FR-076

## Session room
Group members study together with embedded Jitsi Meet voice and video, text chat, and an optional session goal.

### S-33 Session room (UC-05)
Images: screens/S-33_Session-room_Desktop_Default.png, screens/S-33_Session-room_Mobile_Default.png
- Objects: Connection status, video area, audio-only and chat-only switches, Leave session button, session goal field, chat panel.
- User actions: Join, change participation mode, set a goal, chat, and leave.
- System response: Attendance is recorded. If the connection is poor or the video service fails, members can continue with audio only or chat.
- Requirements: FR-063 to FR-066; NFR-8, NFR-12

## Administrator area
Administrators use a separate area with its own header and navigation.

### S-45 Moderation queue (UC-09)
Images: screens/S-45_Moderation-queue_Desktop_Default.png
- Objects: Pending and appeals tabs, flagged item cards, item review panel with the AI flag and reason, Approve, Remove, and Dismiss report buttons, keyboard shortcuts.
- User actions: Review an item and approve, remove, or dismiss it; handle appeals.
- System response: A removal requires a reason. The author is notified and the decision is logged.
- Requirements: FR-097 to FR-101, FR-104

### S-46 Mentor verification (UC-10)
Images: screens/S-46_Mentor-verification_Desktop_Default.png
- Objects: List of verification requests with courses, age, status, and Review button.
- User actions: Open a request and approve it, reject it, or ask for more information.
- System response: The applicant is notified and the action is recorded in the audit log.
- Requirements: FR-110, FR-111, FR-114

### S-47 Users and communities (UC-10)
Images: screens/S-47_Users-and-communities_Desktop_Default.png
- Objects: Users and communities tabs, user search, user rows with status, Suspend, Reactivate, and Change role buttons.
- User actions: Search users, suspend or reactivate an account, change a role, or manage communities.
- System response: Suspension needs a reason and ends active sessions. An Administrator cannot suspend their own account or the last Administrator account.
- Requirements: FR-024, FR-107 to FR-109, FR-113, FR-114
