// Mirrors backend GET /search (Phase 5). Resource hits appear only because resources are mocked.
import { http } from "msw/http";

import type { SearchAnswer, SearchResult, SearchType } from "@/lib/api/types";
import {
  DAILY_AI_REQUEST_LIMIT,
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  SEARCH_TEXT_MAX_LENGTH,
  SEARCH_TEXT_MIN_LENGTH,
} from "@/lib/limits";

import { db, personOf } from "../data/db";
import { api, guard, invalid, ok, scenario, text } from "../http";

const plain = (markdown: string) =>
  markdown
    .replace(/[#*_`>[\]()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const snippet = (value: string) => plain(value).slice(0, 240);
const communityOf = (id: string) => {
  const c = db.communities.find((item) => item.id === id);
  return { id, code: c?.code ?? "", name: c?.name ?? "" };
};

type Candidate = SearchResult & { haystack: string };

function candidates(): Candidate[] {
  const active = new Set(db.communities.filter((c) => c.status === "active").map((c) => c.id));
  const questions = db.questions
    .filter((q) => active.has(q.communityId))
    .map((q): Candidate => ({
      id: q.id,
      postType: "question",
      community: communityOf(q.communityId),
      author: personOf(q.authorId),
      parentId: null,
      parentTitle: null,
      title: q.title,
      snippet: snippet(q.body),
      score: 0,
      createdAt: q.createdAt,
      editedAt: null,
      haystack: `${q.title} ${q.body}`,
    }));
  const answers = db.answers
    .filter((a) => active.has(a.communityId))
    .map((a): Candidate => ({
      id: a.id,
      postType: "answer",
      community: communityOf(a.communityId),
      author: personOf(a.authorId),
      parentId: a.questionId,
      parentTitle: db.questions.find((q) => q.id === a.questionId)?.title ?? null,
      title: null,
      snippet: snippet(a.body),
      score: 0,
      createdAt: a.createdAt,
      editedAt: null,
      haystack: a.body,
    }));
  const resources = db.resources
    .filter((r) => r.status === "published" && active.has(r.communityId))
    .map((r): Candidate => ({
      id: r.id,
      postType: "resource",
      community: communityOf(r.communityId),
      author: personOf(r.authorId),
      parentId: null,
      parentTitle: null,
      title: r.title,
      snippet: snippet(r.description ?? r.file?.name ?? ""),
      score: 0,
      createdAt: r.createdAt,
      editedAt: null,
      haystack: `${r.title} ${r.description ?? ""}`,
    }));
  return [...questions, ...answers, ...resources];
}

// The backend's own wording for the two fallbacks.
const NOTICE = {
  ai_unavailable:
    "Semantic search is temporarily unavailable. Showing keyword search results instead.",
  quota_exceeded:
    "You have reached your daily limit of 50 AI-assisted requests. Showing keyword search results instead.",
} as const;

export const searchHandlers = [
  http.get(api("/search"), ({ request }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const query = new URL(request.url).searchParams;
    const q = text(query.get("q"), SEARCH_TEXT_MIN_LENGTH, SEARCH_TEXT_MAX_LENGTH);
    if (!q)
      return invalid("q", `Search query must be at least ${SEARCH_TEXT_MIN_LENGTH} characters.`);
    const words = q.toLowerCase().split(/\s+/);
    const type = query.get("type") as SearchType | null;
    const course = query.get("communityId");

    const found = (scenario() === "empty" ? [] : candidates())
      .filter((c) => (!type || c.postType === type) && (!course || c.community.id === course))
      .map((c) => ({ c, hits: words.filter((w) => c.haystack.toLowerCase().includes(w)).length }))
      .filter(({ hits }) => hits > 0)
      .sort((a, b) => b.hits - a.hits || b.c.createdAt.localeCompare(a.c.createdAt))
      .map(({ c: { haystack: _haystack, ...result }, hits }) => ({
        ...result,
        score: Math.round((hits / words.length) * 10000) / 10000,
      }));

    const page = Math.max(1, Number(query.get("page")) || 1);
    const limit = Math.min(MAX_PAGE_SIZE, Number(query.get("limit")) || DEFAULT_PAGE_SIZE);
    const state = scenario();
    const reason =
      state === "quota" ? "quota_exceeded" : state === "fallback" ? "ai_unavailable" : null;
    const used = state === "quota" ? DAILY_AI_REQUEST_LIMIT : 1;
    const data: SearchAnswer = {
      query: q,
      mode: reason ? "keyword_fallback" : "semantic",
      fallbackReason: reason,
      notice: reason ? NOTICE[reason] : null,
      aiQuota: { limit: DAILY_AI_REQUEST_LIMIT, used, remaining: DAILY_AI_REQUEST_LIMIT - used },
      items: found.slice((page - 1) * limit, page * limit),
    };
    return ok(data, 200, { page, limit, total: found.length });
  }),
];
