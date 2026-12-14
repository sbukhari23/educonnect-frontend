// Draft text, written for the MVP. The team must review it before a public release.
import type { LegalDoc } from "@/lib/routes";

export const LEGAL_UPDATED = "14 December 2026";

export const legalContent: Record<LegalDoc, { heading: string; text: string }[]> = {
  terms: [
    {
      heading: "Using EduConnect",
      text: "EduConnect is a learning platform for university students. Use it to ask questions, answer others and share study material for your courses.",
    },
    {
      heading: "Your content",
      text: "You keep ownership of what you post. Share only material you have the right to share. Other students in a course can read what you post there.",
    },
    {
      heading: "Account rules",
      text: "Keep one account and keep your password to yourself. Posts that break the community guidelines can be removed, and accounts can be suspended.",
    },
  ],
  privacy: [
    {
      heading: "What we store",
      text: "Your name, email address, role and a protected form of your password, the courses you join, and what you post, upload and vote on.",
    },
    {
      heading: "Who can see it",
      text: "Your name, role and posts are visible to other signed-in users. Your email address is not shown to other students. Administrators can see account details to run the platform.",
    },
    {
      heading: "Cookies",
      text: "One cookie keeps you signed in. It is needed for the platform to work.",
    },
  ],
  guidelines: [
    {
      heading: "Be respectful",
      text: "Discuss the work, not the person. Harassment, hate speech and personal information about others are not allowed.",
    },
    {
      heading: "Keep it academic",
      text: "Post in the course the question belongs to. Say what you tried, and explain your answers so others can learn from them.",
    },
    {
      heading: "Be honest",
      text: "Do not ask others to complete graded work for you, and do not share live exam or assignment answers.",
    },
  ],
};
