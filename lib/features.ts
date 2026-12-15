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
  // The backend has no resource routes yet (its Phase 6). On with mocks, or NEXT_PUBLIC_FEATURE_RESOURCES=1 once built.
  resources:
    process.env.NEXT_PUBLIC_API_MOCK === "1" || process.env.NEXT_PUBLIC_FEATURE_RESOURCES === "1",
} satisfies Record<string, boolean>;

export type Feature = keyof typeof features;
