// PROVISIONAL (Q-9): the route and the `mode` fields in `meta` follow the backend's plan and Q-7.
import { http } from "msw/http";

import type { SearchMeta, SearchResult, SearchType } from "@/lib/api/types";
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE, SEARCH_QUERY_MAX_LENGTH } from "@/lib/limits";

import { db, personOf } from "../data/db";
import { api, guard, invalid, ok, scenario, text } from "../http";

const plain = (markdown: string) =>
  markdown
    .replace(/[#*_`>[\]()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const snippet = (value: string) => plain(value).slice(0, 140);
const codeOf = (communityId: string) =>
  db.communities.find((c) => c.id === communityId)?.code ?? "";

type Candidate = SearchResult & { haystack: string };

function candidates(): Candidate[] {
  const active = new Set(db.communities.filter((c) => c.status === "active").map((c) => c.id));
  const questions = db.questions
    .filter((q) => active.has(q.communityId))
    .map((q): Candidate => ({
      type: "question",
      id: q.id,
      communityId: q.communityId,
      communityCode: codeOf(q.communityId),
      title: q.title,
      snippet: snippet(q.body),
      questionId: null,
      author: personOf(q.authorId),
      createdAt: q.createdAt,
      haystack: `${q.title} ${q.body}`,
    }));
  const answers = db.answers
    .filter((a) => active.has(a.communityId))
    .map((a): Candidate => ({
      type: "answer",
      id: a.id,
      communityId: a.communityId,
      communityCode: codeOf(a.communityId),
      title: db.questions.find((q) => q.id === a.questionId)?.title ?? "Answer",
      snippet: snippet(a.body),
      questionId: a.questionId,
      author: personOf(a.authorId),
      createdAt: a.createdAt,
      haystack: a.body,
    }));
  const resources = db.resources
    .filter((r) => r.status === "published" && active.has(r.communityId))
    .map((r): Candidate => ({
      type: "resource",
      id: r.id,
      communityId: r.communityId,
      communityCode: codeOf(r.communityId),
      title: r.title,
      snippet: snippet(r.description ?? r.file?.name ?? ""),
      questionId: null,
      author: personOf(r.authorId),
      createdAt: r.createdAt,
      haystack: `${r.title} ${r.description ?? ""}`,
    }));
  return [...questions, ...answers, ...resources];
}

export const searchHandlers = [
  http.get(api("/search"), ({ request }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const query = new URL(request.url).searchParams;
    const q = text(query.get("q"), 1, SEARCH_QUERY_MAX_LENGTH);
    if (!q) return invalid("q", "Enter something to search for");
    const words = q.toLowerCase().split(/\s+/);
    const type = query.get("type") as SearchType | null;
    const course = query.get("communityId");

    const found = (scenario() === "empty" ? [] : candidates())
      .filter((c) => (!type || c.type === type) && (!course || c.communityId === course))
      .map((c) => ({ c, score: words.filter((w) => c.haystack.toLowerCase().includes(w)).length }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score || b.c.createdAt.localeCompare(a.c.createdAt))
      .map(({ c: { haystack: _haystack, ...result } }) => result);

    const page = Math.max(1, Number(query.get("page")) || 1);
    const limit = Math.min(MAX_PAGE_SIZE, Number(query.get("limit")) || DEFAULT_PAGE_SIZE);
    const state = scenario();
    const meta: SearchMeta = {
      page,
      limit,
      total: found.length,
      mode: state === "quota" || state === "fallback" ? "keyword" : "semantic",
      fallbackReason:
        state === "quota" ? "quota_exceeded" : state === "fallback" ? "ai_unavailable" : null,
    };
    return ok(found.slice((page - 1) * limit, page * limit), 200, meta);
  }),
];
