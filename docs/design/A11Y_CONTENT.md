## 7. Accessibility, responsiveness, content and error rules

The SRS requires WCAG 2.1 AA only for registration, login and Q&A (EIR-8); this plan applies AA to every screen because the cost is low when built into components, and it strengthens the G3 "usability" score.

**Accessibility checklist (annotated on each Figma frame)**

- Contrast: text ≥ 4.5:1, large text and UI boundaries ≥ 3:1 (tokens in §6 already pass).
- Keyboard: logical tab order drawn as numbered annotations; visible 2-px focus ring (`primary/600`, 2 px offset); skip-to-content link; Esc closes dialogs; focus returns to the trigger.
- Shortcuts: `/` or Ctrl/⌘ K search, `N` new question in a community, `J/K` next/previous item and `A/R/D` approve/remove/dismiss in the moderation queue (all listed under `?`).
- Screen readers: landmark regions (header, nav, main), heading order H1→H3, labels on every input and icon button, `aria-live` for toasts, new chat messages and upload progress.
- Forms: labels above fields (never placeholder-only), required marked in text, error summary at top + inline message linked to the field.
- Motion: respect reduced-motion; no auto-playing animation; nothing flashes.
- Touch: targets ≥ 44×44 px; 8 px minimum between adjacent targets.
- Zoom/reflow: usable at 200% zoom and 320 CSS px reflow (WCAG 1.4.10).
- Media: session room offers captions-capable Jitsi and chat-only mode; images in resources get alt text field on upload.

**Responsive behaviour**

| Breakpoint | Layout | Navigation | Notes |
| --- | --- | --- | --- |
| 360–767 (mobile, design at 360) | Single column, sheets for dialogs | Bottom tab bar + top bar (search icon, bell) | Ask/Upload as floating primary button; tables become cards |
| 768–1279 (tablet, design at 768) | Two columns where useful (thread + side panel collapses) | Collapsible icon sidebar | Similar-threads panel becomes a drawer |
| 1280+ (desktop, design at 1440) | Sidebar + content (max 1200) + optional right rail | Full sidebar | Admin tables use full width with sticky headers |

**Content and microcopy standards (EIR-4, EIR-7)**

| Situation | Pattern | Example copy |
| --- | --- | --- |
| Field error | Inline, below field, says how to fix | "Use at least 8 characters, including a number." |
| Failed login | One generic message, no hint which field | "Email or password is incorrect." |
| Lockout | State time remaining | "Too many attempts. Try again in 15 minutes." |
| Upload failure | Message + Retry, metadata kept | "Upload failed. Your details are saved — Retry." |
| Service down | Banner, feature degrades | "Smart search is unavailable. Showing keyword results." |
| Chat offline | Status in header + per-message resend | "Disconnected. Messages will send when you're back." |
| Held content | Neutral, explains next step | "Your post is being reviewed and will appear once approved." |
| Destructive action | Confirm dialog names the object and consequence | "Leave CS-212? Your posts will stay visible." |
| AI output | Label + source + controls | "AI-generated · 3 sources · Report" |
| AI limit | State limit and reset time | "You've used today's 50 AI requests. Resets at midnight." |

All strings live on a Figma "Content dictionary" page with keys (`auth.login.error.generic`) matching the central English resource file. Times show in the user's local zone with relative format ("in 2 h", "yesterday 4:30 PM").

**AI and trust rules:** AI blocks use the `ai` colour, a sparkle icon and the word "AI-generated"; they never look like human posts. Summaries cite sources as inline links (FR-034). Tags and extracted tasks are editable chips. A request detected as graded work shows a redirect card to resources and mentors, never a refusal wall (FR-037).
