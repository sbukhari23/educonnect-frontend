## 9. Post-MVP (P9)

Start only after PQ.7. Each P9 task: confirm with the user and Hassan that the backend part exists or is planned, re-sync its contract, turn on its flag, then follow the Build and Wire recipes. Screen notes from revision 1 still apply:

- Verification S-03/S-04: resend with cooldown; expired link → resend.
- Password reset S-06 (FR-009): request always shows the same confirmation; reset asks for the new password twice, then login.
- Profiles S-10 to S-12: per-field visibility; avatar JPG/PNG with crop. Settings S-13: notification prefs, DM privacy, theme, password, delete account.
- Q&A extras: Peer Mentor/Admin verification badge (FR-117), attachments, similar-question panel, AI summary with label and report, editable AI tags; held state S-23 visible only to the author.
- Groups and sessions S-27 to S-34: public/private (FR-116), goals with AI-extracted tasks that need accept, Jitsi via `@jitsi/react-sdk`, audio-only and chat-only modes, past start rejected.
- Mentorship S-35 to S-39: verified mentors only, duplicate pending blocked, 72-h expiry countdown, availability grid, rating after completion.
- Messages and notifications S-40, S-41: Socket.IO, sent/read, presence, reconnect + resend, messages ≤ 2,000 chars, withdrawn placeholder; bell badge.
- Reputation S-42 (thresholds from the API), Report/Block/Appeal S-43.
- Admin S-44 to S-48: moderation queue with keyboard A/R/D, removal needs a reason, cannot suspend self or the last admin, audit log filters.
