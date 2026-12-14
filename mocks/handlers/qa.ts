import { http } from "msw/http";

import type { Answer, Comment, Question, ThreadState } from "@/lib/api/types";
import {
  POST_BODY_MAX_LENGTH,
  POST_BODY_MIN_LENGTH,
  QUESTION_TITLE_MAX_LENGTH,
  QUESTION_TITLE_MIN_LENGTH,
} from "@/lib/limits";

import {
  db,
  type MockAnswer,
  type MockComment,
  type MockPost,
  type MockQuestion,
  nextId,
  people,
} from "../data/db";
import { api, body, conflict, forbidden, guard, invalid } from "../http";
import { noContent, notFound, ok, paginate, scenario, text } from "../http";

const stateOf = (q: MockQuestion): ThreadState =>
  scenario() === "locked" ? "locked" : q.threadState;
const locked = () => conflict("This thread is locked");

const base = (post: MockPost) => ({
  id: post.id,
  communityId: post.communityId,
  body: post.body,
  createdAt: post.createdAt,
  editedAt: post.editedAt,
  isEdited: post.editedAt !== null,
  author: people.find((p) => p.id === post.authorId) ?? {
    id: post.authorId,
    name: "New member",
    role: "student" as const,
  },
});

const score = (a: MockAnswer) => Object.values(a.votes).reduce<number>((sum, v) => sum + v, 0);
const answersOf = (questionId: string) => db.answers.filter((a) => a.questionId === questionId);
const comment = (c: MockComment): Comment => ({ ...base(c), parentId: c.parentId });
const commentsOf = (parentId: string) =>
  db.comments.filter((c) => c.parentId === parentId).map(comment);

function question(q: MockQuestion): Question {
  const answers = answersOf(q.id);
  return {
    ...base(q),
    title: q.title,
    status: "published",
    threadState: stateOf(q),
    answerCount: answers.length,
    voteScore: answers.reduce((total, a) => total + score(a), 0),
    hasAcceptedAnswer: answers.some((a) => a.acceptedAt),
  };
}

const answer = (a: MockAnswer, userId: string): Answer => ({
  ...base(a),
  questionId: a.questionId,
  acceptedAt: a.acceptedAt,
  isAccepted: a.acceptedAt !== null,
  voteScore: score(a),
  userVote: a.votes[userId] ?? null,
  comments: commentsOf(a.id),
});

const findQuestion = (id: unknown) => db.questions.find((q) => q.id === id);
const findAnswer = (id: unknown) => db.answers.find((a) => a.id === id);
const findComment = (id: unknown) => db.comments.find((c) => c.id === id);
const isMember = (userId: string, communityId: string) =>
  Boolean(db.memberships[userId]?.[communityId]) &&
  db.communities.some((c) => c.id === communityId && c.status === "active");

const newPost = (communityId: string, authorId: string, content: string): MockPost => ({
  id: nextId(),
  communityId,
  authorId,
  body: content,
  createdAt: new Date().toISOString(),
  editedAt: null,
});

const readBody = (input: Record<string, unknown>) =>
  text(input.body, POST_BODY_MIN_LENGTH, POST_BODY_MAX_LENGTH);
const readTitle = (input: Record<string, unknown>) =>
  text(input.title, QUESTION_TITLE_MIN_LENGTH, QUESTION_TITLE_MAX_LENGTH);
const badBody = () => invalid("body", "Write between 1 and 20000 characters");
const badTitle = () => invalid("title", "Write between 5 and 200 characters");

/** The signed-in user's own post, or the response to send instead. */
function own<T extends MockPost>(post: T | undefined) {
  const user = guard();
  if (user instanceof Response) return user;
  if (!post) return notFound();
  return post.authorId === user.id ? post : forbidden();
}

async function addComment(request: Request, q: MockQuestion | undefined, parentId?: string) {
  const user = guard();
  if (user instanceof Response) return user;
  if (!q || !parentId) return notFound();
  if (!isMember(user.id, q.communityId)) return forbidden();
  if (stateOf(q) === "locked") return locked();
  const content = readBody(await body(request));
  if (!content) return badBody();
  const created = { ...newPost(q.communityId, user.id, content), parentId };
  db.comments.push(created);
  return ok(comment(created), 201);
}

/** The thread a comment belongs to, whether it is on the question or on an answer. */
const threadOfComment = (c: MockComment) =>
  findQuestion(c.parentId) ?? findQuestion(findAnswer(c.parentId)?.questionId);

const questionHandlers = [
  http.post(api("/communities/:communityId/questions"), async ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const communityId = String(params.communityId);
    if (!db.communities.some((c) => c.id === communityId)) return notFound();
    if (!isMember(user.id, communityId)) return forbidden();
    const input = await body(request);
    const title = readTitle(input);
    const content = readBody(input);
    if (!title) return badTitle();
    if (!content) return badBody();
    const created: MockQuestion = {
      ...newPost(communityId, user.id, content),
      title,
      threadState: "open",
    };
    db.questions.push(created);
    return ok(question(created), 201);
  }),

  http.get(api("/communities/:communityId/questions"), ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    if (!db.communities.some((c) => c.id === params.communityId)) return notFound();
    const query = new URL(request.url).searchParams;
    let list = db.questions.filter((q) => q.communityId === params.communityId).map(question);
    if (query.get("unanswered") === "true") list = list.filter((q) => q.answerCount === 0);
    const byVotes = query.get("sort") === "votes";
    list.sort(
      (a, b) => (byVotes ? b.voteScore - a.voteScore : 0) || b.createdAt.localeCompare(a.createdAt),
    );
    return paginate(request, list);
  }),

  http.get(api("/questions/:questionId"), ({ params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const q = findQuestion(params.questionId);
    if (!q) return notFound();
    const answers = answersOf(q.id)
      .map((a) => answer(a, user.id))
      .sort(
        (a, b) =>
          Number(b.isAccepted) - Number(a.isAccepted) ||
          b.voteScore - a.voteScore ||
          a.createdAt.localeCompare(b.createdAt),
      );
    return ok({ ...question(q), comments: commentsOf(q.id), answers });
  }),

  http.patch(api("/questions/:questionId/state"), async ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const q = findQuestion(params.questionId);
    if (!q) return notFound();
    const state = (await body(request)).threadState as ThreadState;
    if (!["open", "closed", "locked"].includes(state)) return invalid("threadState", "Unknown");
    const authorMay = q.authorId === user.id && state !== "locked" && stateOf(q) !== "locked";
    if (user.role !== "admin" && !authorMay) return forbidden();
    q.threadState = state;
    return ok({ id: q.id, threadState: state });
  }),

  http.patch(api("/questions/:questionId"), async ({ request, params }) => {
    const q = own(findQuestion(params.questionId));
    if (q instanceof Response) return q;
    if (stateOf(q) === "locked") return locked();
    const input = await body(request);
    if (input.title === undefined && input.body === undefined) {
      return invalid("body", "Nothing to change");
    }
    const title = input.title === undefined ? q.title : readTitle(input);
    const content = input.body === undefined ? q.body : readBody(input);
    if (!title) return badTitle();
    if (!content) return badBody();
    Object.assign(q, { title, body: content, editedAt: new Date().toISOString() });
    return ok(question(q));
  }),

  http.delete(api("/questions/:questionId"), ({ params }) => {
    const q = own(findQuestion(params.questionId));
    if (q instanceof Response) return q;
    db.questions = db.questions.filter((item) => item !== q);
    return noContent();
  }),
];

const replyHandlers = [
  http.post(api("/questions/:questionId/answers"), async ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const q = findQuestion(params.questionId);
    if (!q) return notFound();
    if (!isMember(user.id, q.communityId)) return forbidden();
    if (stateOf(q) !== "open") return conflict("This thread takes no new answers");
    const content = readBody(await body(request));
    if (!content) return badBody();
    const created: MockAnswer = {
      ...newPost(q.communityId, user.id, content),
      questionId: q.id,
      acceptedAt: null,
      votes: {},
    };
    db.answers.push(created);
    return ok(answer(created, user.id), 201);
  }),

  http.post(api("/questions/:questionId/comments"), ({ request, params }) => {
    const q = findQuestion(params.questionId);
    return addComment(request, q, q?.id);
  }),

  http.post(api("/answers/:answerId/comments"), ({ request, params }) => {
    const a = findAnswer(params.answerId);
    return addComment(request, findQuestion(a?.questionId), a?.id);
  }),

  http.put(api("/questions/:questionId/accepted-answer"), async ({ request, params }) => {
    const q = own(findQuestion(params.questionId));
    if (q instanceof Response) return q;
    if (stateOf(q) === "locked") return locked();
    const chosen = findAnswer((await body(request)).answerId);
    if (!chosen || chosen.questionId !== q.id) return notFound();
    const acceptedAt = new Date().toISOString();
    for (const a of answersOf(q.id)) a.acceptedAt = a === chosen ? acceptedAt : null;
    return ok({ questionId: q.id, answerId: chosen.id, acceptedAt });
  }),

  http.delete(api("/questions/:questionId/accepted-answer"), ({ params }) => {
    const q = own(findQuestion(params.questionId));
    if (q instanceof Response) return q;
    if (stateOf(q) === "locked") return locked();
    for (const a of answersOf(q.id)) a.acceptedAt = null;
    return noContent();
  }),

  http.put(api("/answers/:answerId/vote"), async ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const a = findAnswer(params.answerId);
    if (!a) return notFound();
    if (a.authorId === user.id || !isMember(user.id, a.communityId)) return forbidden();
    const value = (await body(request)).value;
    if (value !== 1 && value !== -1) return invalid("value", "Use 1 or -1");
    a.votes[user.id] = value;
    return ok({ answerId: a.id, voteScore: score(a), userVote: value });
  }),

  http.delete(api("/answers/:answerId/vote"), ({ params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const a = findAnswer(params.answerId);
    if (!a || !a.votes[user.id]) return notFound();
    delete a.votes[user.id];
    return ok({ answerId: a.id, voteScore: score(a), userVote: null });
  }),

  http.patch(api("/answers/:answerId"), async ({ request, params }) => {
    const a = own(findAnswer(params.answerId));
    if (a instanceof Response) return a;
    const q = findQuestion(a.questionId);
    if (q && stateOf(q) === "locked") return locked();
    const content = readBody(await body(request));
    if (!content) return badBody();
    Object.assign(a, { body: content, editedAt: new Date().toISOString() });
    return ok(answer(a, a.authorId));
  }),

  http.delete(api("/answers/:answerId"), ({ params }) => {
    const a = own(findAnswer(params.answerId));
    if (a instanceof Response) return a;
    db.answers = db.answers.filter((item) => item !== a);
    db.comments = db.comments.filter((c) => c.parentId !== a.id);
    return noContent();
  }),

  http.patch(api("/comments/:commentId"), async ({ request, params }) => {
    const c = own(findComment(params.commentId));
    if (c instanceof Response) return c;
    const q = threadOfComment(c);
    if (q && stateOf(q) === "locked") return locked();
    const content = readBody(await body(request));
    if (!content) return badBody();
    Object.assign(c, { body: content, editedAt: new Date().toISOString() });
    return ok(comment(c));
  }),

  http.delete(api("/comments/:commentId"), ({ params }) => {
    const c = own(findComment(params.commentId));
    if (c instanceof Response) return c;
    db.comments = db.comments.filter((item) => item !== c);
    return noContent();
  }),
];

export const qaHandlers = [...questionHandlers, ...replyHandlers];
