// Response shapes mirrored from the backend, commit 073679c. See docs/api/CONTRACT.md.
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
