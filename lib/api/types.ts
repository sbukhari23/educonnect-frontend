// Response shapes mirrored from the backend, commit d80a7db. See docs/api/CONTRACT.md.
import type { ErrorCode } from "./error-codes";

export type PaginationMeta = { page: number; limit: number; total: number };

export type ApiSuccess<T> = { success: true; data: T; meta?: PaginationMeta };

export type ApiFailure = {
  success: false;
  error: { code: ErrorCode; message: string; details?: { field: string; message: string }[] };
};

/** Better Auth routes do not use the envelope; `code` is not always present. */
export type AuthFailure = { message: string; code?: string };

export type UserRole = "student" | "peer_mentor" | "admin";
export type SelfRegisterRole = Exclude<UserRole, "admin">;
export type AccountStatus = "active" | "suspended";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: AccountStatus;
};

export type AdminUser = CurrentUser & { suspensionReason: string | null };

export type AuthUser = CurrentUser & {
  emailVerified: boolean;
  image?: string | null;
  suspensionReason?: string | null;
  createdAt: string;
  updatedAt: string;
};

/** sign-up and sign-in also return a token; the cookie is what is used, never store the token. */
export type AuthResult = { token: string; user: AuthUser };

export type Health = {
  status: "ok";
  database: "connected";
  pgvector: true;
  timestamp: string;
  uptime: number;
};

export type AccountStatusBody = { status: AccountStatus; suspensionReason?: string | null };
export type PageQuery = { page?: number; limit?: number };
export type CommunityBody = { code: string; name: string; description?: string | null };

export type CommunityStatus = "active" | "archived";

export type CommunityRecord = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  status: CommunityStatus;
  createdAt: string;
  updatedAt: string;
};

export type CommunitySummary = CommunityRecord & { memberCount: number; isMember: boolean };
export type MyCommunitySummary = CommunitySummary & { joinedAt: string };
export type CommunityMembership = { userId: string; communityId: string; joinedAt: string };

export type VoteValue = -1 | 1;
export type ThreadState = "open" | "closed" | "locked";
export type QuestionSort = "recent" | "votes";

export type PostAuthor = { id: string; name: string; role: UserRole };

type PostBase = {
  id: string;
  communityId: string;
  body: string;
  createdAt: string;
  editedAt: string | null;
  isEdited: boolean;
  author: PostAuthor;
};

export type Question = PostBase & {
  title: string;
  status: "published";
  threadState: ThreadState;
  answerCount: number;
  voteScore: number;
  hasAcceptedAnswer: boolean;
};

export type Comment = PostBase & { parentId: string };

export type Answer = PostBase & {
  questionId: string;
  acceptedAt: string | null;
  isAccepted: boolean;
  voteScore: number;
  userVote: VoteValue | null;
  comments: Comment[];
};

export type Thread = Question & { comments: Comment[]; answers: Answer[] };

export type QuestionBody = { title: string; body: string };
export type VoteResult = { answerId: string; voteScore: number; userVote: VoteValue | null };
export type AcceptedAnswer = { questionId: string; answerId: string; acceptedAt: string };
export type ThreadStateResult = { id: string; threadState: ThreadState };
export type ListQuestionsQuery = PageQuery & { sort?: QuestionSort; unanswered?: boolean };

// CONFIRMED (backend 7888189, Phase 6): /communities/:id/resources and /resources/:id.
export type ResourceFileType = "pdf" | "docx" | "pptx" | "txt" | "png" | "jpeg" | "mp4";
export type ResourceStatus = "awaiting_file" | "published";

export type Resource = {
  id: string;
  communityId: string;
  title: string;
  description: string | null;
  status: ResourceStatus;
  createdAt: string;
  editedAt: string | null;
  isEdited: boolean;
  author: PostAuthor;
  /** Null until step 2 (the file) is done. */
  file: {
    id: string;
    originalName: string;
    mimeType: string;
    fileType: ResourceFileType;
    sizeBytes: number;
    sha256: string;
    createdAt: string;
  } | null;
};

export type ResourceBody = { title: string; description?: string | null };
export type ResourceUrl = { url: string; expiresAt: string };
export type ListResourcesQuery = PageQuery & { type?: ResourceFileType };

// CONFIRMED (backend d80a7db..origin/main, Phase 5): GET /search.
export type SearchType = "question" | "answer" | "resource";
export type SearchMode = "semantic" | "keyword_fallback";
export type SearchFallbackReason = "ai_unavailable" | "quota_exceeded";

export type SearchResult = {
  id: string;
  postType: SearchType;
  community: { id: string; code: string; name: string };
  author: PostAuthor;
  /** For answers: the question that holds them. */
  parentId: string | null;
  parentTitle: string | null;
  title: string | null;
  snippet: string;
  score: number;
  createdAt: string;
  editedAt: string | null;
};

export type AiQuota = { limit: number; used: number; remaining: number };

export type SearchAnswer = {
  query: string;
  mode: SearchMode;
  fallbackReason: SearchFallbackReason | null;
  /** Plain-language explanation of a fallback, from the backend. */
  notice: string | null;
  aiQuota: AiQuota;
  items: SearchResult[];
};

export type SearchQuery = PageQuery & { q: string; communityId?: string; type?: SearchType };
