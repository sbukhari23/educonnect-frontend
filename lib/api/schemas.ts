// Zod shapes of the responses in docs/api/CONTRACT.md, backend commit d80a7db.
import { z } from "zod";

import type * as T from "./types";

const role = z.enum(["student", "peer_mentor", "admin"]);
const accountStatus = z.enum(["active", "suspended"]);
const voteValue = z.union([z.literal(-1), z.literal(1)]);

export const currentUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role,
  status: accountStatus,
}) satisfies z.ZodType<T.CurrentUser>;

export const adminUserSchema = currentUserSchema.extend({
  suspensionReason: z.string().nullable(),
}) satisfies z.ZodType<T.AdminUser>;

export const healthSchema = z.object({
  status: z.literal("ok"),
  database: z.literal("connected"),
  pgvector: z.literal(true),
  timestamp: z.string(),
  uptime: z.number(),
}) satisfies z.ZodType<T.Health>;

export const communityRecordSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  status: z.enum(["active", "archived"]),
  createdAt: z.string(),
  updatedAt: z.string(),
}) satisfies z.ZodType<T.CommunityRecord>;

export const communitySchema = communityRecordSchema.extend({
  memberCount: z.number(),
  isMember: z.boolean(),
}) satisfies z.ZodType<T.CommunitySummary>;

export const myCommunitySchema = communitySchema.extend({
  joinedAt: z.string(),
}) satisfies z.ZodType<T.MyCommunitySummary>;

export const membershipSchema = z.object({
  userId: z.string(),
  communityId: z.string(),
  joinedAt: z.string(),
}) satisfies z.ZodType<T.CommunityMembership>;

const authorSchema = z.object({ id: z.string(), name: z.string(), role });

const postBase = z.object({
  id: z.string(),
  communityId: z.string(),
  body: z.string(),
  createdAt: z.string(),
  editedAt: z.string().nullable(),
  isEdited: z.boolean(),
  author: authorSchema,
});

export const questionSchema = postBase.extend({
  title: z.string(),
  status: z.literal("published"),
  threadState: z.enum(["open", "closed", "locked"]),
  answerCount: z.number(),
  voteScore: z.number(),
  hasAcceptedAnswer: z.boolean(),
}) satisfies z.ZodType<T.Question>;

export const commentSchema = postBase.extend({
  parentId: z.string(),
}) satisfies z.ZodType<T.Comment>;

export const answerSchema = postBase.extend({
  questionId: z.string(),
  acceptedAt: z.string().nullable(),
  isAccepted: z.boolean(),
  voteScore: z.number(),
  userVote: voteValue.nullable(),
  comments: z.array(commentSchema),
}) satisfies z.ZodType<T.Answer>;

export const threadSchema = questionSchema.extend({
  comments: z.array(commentSchema),
  answers: z.array(answerSchema),
}) satisfies z.ZodType<T.Thread>;

export const voteResultSchema = z.object({
  answerId: z.string(),
  voteScore: z.number(),
  userVote: voteValue.nullable(),
}) satisfies z.ZodType<T.VoteResult>;

export const acceptedAnswerSchema = z.object({
  questionId: z.string(),
  answerId: z.string(),
  acceptedAt: z.string(),
}) satisfies z.ZodType<T.AcceptedAnswer>;

export const threadStateSchema = z.object({
  id: z.string(),
  threadState: z.enum(["open", "closed", "locked"]),
}) satisfies z.ZodType<T.ThreadStateResult>;

const resourceFileType = z.enum(["pdf", "docx", "pptx", "txt", "png", "jpeg", "mp4"]);

export const resourceSchema = z.object({
  id: z.string(),
  communityId: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  status: z.enum(["awaiting_file", "published"]),
  file: z
    .object({
      id: z.string(),
      originalName: z.string(),
      mimeType: z.string(),
      fileType: resourceFileType,
      sizeBytes: z.number(),
      sha256: z.string(),
      createdAt: z.string(),
    })
    .nullable(),
  author: authorSchema,
  createdAt: z.string(),
  editedAt: z.string().nullable(),
  isEdited: z.boolean(),
}) satisfies z.ZodType<T.Resource>;

export const resourceUrlSchema = z.object({
  url: z.string(),
  expiresAt: z.string(),
}) satisfies z.ZodType<T.ResourceUrl>;

export const searchResultSchema = z.object({
  id: z.string(),
  postType: z.enum(["question", "answer", "resource"]),
  community: z.object({ id: z.string(), code: z.string(), name: z.string() }),
  author: authorSchema,
  parentId: z.string().nullable(),
  parentTitle: z.string().nullable(),
  title: z.string().nullable(),
  snippet: z.string(),
  score: z.number(),
  createdAt: z.string(),
  editedAt: z.string().nullable(),
}) satisfies z.ZodType<T.SearchResult>;

export const searchAnswerSchema = z.object({
  query: z.string(),
  mode: z.enum(["semantic", "keyword_fallback"]),
  fallbackReason: z.enum(["ai_unavailable", "quota_exceeded"]).nullable(),
  notice: z.string().nullable(),
  aiQuota: z.object({ limit: z.number(), used: z.number(), remaining: z.number() }),
  items: z.array(searchResultSchema),
}) satisfies z.ZodType<T.SearchAnswer>;
