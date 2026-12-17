// Limits mirrored from the backend (src/constants/limits.ts and Zod schemas), commit d80a7db.
// Values marked "SRS" belong to backend phases that are not built yet. Do not add invented limits.

export const SESSION_INACTIVITY_TIMEOUT_MINUTES = 30;
export const LOGIN_LOCKOUT_MINUTES = 15;

export const NAME_MAX_LENGTH = 100;
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;

export const COMMUNITY_CODE_MIN_LENGTH = 2;
export const COMMUNITY_CODE_MAX_LENGTH = 32;
export const COMMUNITY_CODE_PATTERN = /^[A-Z0-9][A-Z0-9\s\-/]*$/;
export const COMMUNITY_NAME_MIN_LENGTH = 2;
export const COMMUNITY_NAME_MAX_LENGTH = 150;
export const COMMUNITY_DESCRIPTION_MAX_LENGTH = 2000;

export const SEARCH_QUERY_MAX_LENGTH = 100;
/** Search across posts (GET /search): 2 to 300 characters. */
export const SEARCH_TEXT_MIN_LENGTH = 2;
export const SEARCH_TEXT_MAX_LENGTH = 300;
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 50;

export const SUSPENSION_REASON_MAX_LENGTH = 500;
export const SIGNED_URL_EXPIRY_SECONDS = 300;

// Posts (FR-025)
export const POST_BODY_MIN_LENGTH = 1;
export const QUESTION_TITLE_MIN_LENGTH = 5;
export const QUESTION_TITLE_MAX_LENGTH = 200;
export const POST_BODY_MAX_LENGTH = 20_000;

// SRS FR-044 (size also in the backend: MAX_RESOURCE_FILE_BYTES)
export const MAX_RESOURCE_FILE_BYTES = 25 * 1024 * 1024;
export const RESOURCE_FILE_TYPES = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  txt: "text/plain",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  mp4: "video/mp4",
} as const;

// SRS BR-10
export const DAILY_AI_REQUEST_LIMIT = 50;

// Frontend only: long enough for 25 MB on a slow connection (browser request and Next.js forwarding).
export const UPLOAD_TIMEOUT_MS = 10 * 60 * 1000;
