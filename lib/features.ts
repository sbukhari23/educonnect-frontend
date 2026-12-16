/** Features outside the MVP. Navigation, buttons, tabs and routes read these flags. */
export const features = {
  verification: false,
  passwordReset: false,
  profiles: false,
  groups: false,
  mentorship: false,
  messaging: false,
  notifications: false,
  reputation: false,
  moderation: false,
  aiSummaries: false,
  communityRequests: false,
  // The backend has no unarchive route yet, so the button shows on mock data only.
  unarchive: process.env.NEXT_PUBLIC_API_MOCK === "1",
} satisfies Record<string, boolean>;

export type Feature = keyof typeof features;
