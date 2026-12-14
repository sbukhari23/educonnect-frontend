import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { api } from "@/lib/api/client";
import { type ApiError, fieldErrors } from "@/lib/api/errors";
import * as s from "@/lib/api/schemas";
import { setMockSession } from "@/lib/auth/mock";
import { answerId, communityId, questionId, resetDb } from "@/mocks/data/db";
import { handlers } from "@/mocks/handlers";

const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
beforeEach(() => setMockSession("student"));
afterEach(() => {
  resetDb();
  setMockSession(null);
  window.history.replaceState(null, "", "/");
});
afterAll(() => server.close());

const status = async (promise: Promise<unknown>) =>
  ((await promise.catch((e) => e)) as ApiError).status;

/** Schemas are checked by the client, so a wrong mock shape fails these calls. */
describe("mock API", () => {
  it("serves health and the current user", async () => {
    await api.get("/health", { schema: s.healthSchema });
    await expect(api.get("/users/me", { schema: s.currentUserSchema })).resolves.toMatchObject({
      name: "Ayesha Khan",
    });
  });

  it("applies the backend guards", async () => {
    expect(await status(api.list("/admin/communities"))).toBe(403);
    setMockSession("suspended");
    expect(await status(api.list("/communities"))).toBe(403);
    setMockSession(null);
    expect(await status(api.list("/communities"))).toBe(401);
  });

  it("lists, searches, joins and leaves communities", async () => {
    const all = await api.list("/communities", { schema: s.communitySchema });
    expect(all.items.map((c) => c.code)).toEqual(["CS-212", "CS-220", "CS-250", "MATH-101"]);
    const found = await api.list("/communities", { query: { search: "data" } });
    expect(found.meta.total).toBe(2);
    const mine = await api.list("/communities/me", { schema: s.myCommunitySchema });
    expect(mine.meta.total).toBe(2);
    const path = `/communities/${communityId(3)}/membership`;
    await api.post(path, { schema: s.membershipSchema });
    expect(await status(api.post(path))).toBe(409);
    await expect(
      api.get(`/communities/${communityId(3)}`, { schema: s.communitySchema }),
    ).resolves.toMatchObject({ isMember: true, memberCount: 24 });
    await api.delete(path);
  });

  it("lets an admin create, edit and archive, and rejects a duplicate code", async () => {
    setMockSession("admin");
    const created = await api.post("/admin/communities", {
      body: { code: "se-300", name: "Software Engineering" },
      schema: s.communityRecordSchema,
    });
    expect(created.code).toBe("SE-300");
    const path = `/admin/communities/${created.id}`;
    expect(await status(api.patch(path, { body: { code: "CS-212" } }))).toBe(409);
    await api.patch(path, { body: { name: "Software Design" }, schema: s.communityRecordSchema });
    await expect(
      api.patch(`${path}/archive`, { schema: s.communityRecordSchema }),
    ).resolves.toMatchObject({ status: "archived" });
    await api.list("/admin/communities", { schema: s.communitySchema });
    await api.patch("/admin/users/mock-student/status", {
      body: { status: "suspended", suspensionReason: "Spam" },
      schema: s.adminUserSchema,
    });
  });

  it("runs a whole Q&A thread", async () => {
    const list = `/communities/${communityId(1)}/questions`;
    const unanswered = await api.list(list, {
      query: { unanswered: true },
      schema: s.questionSchema,
    });
    expect(unanswered.items.map((q) => q.title)).toContain("Abstract class or interface?");

    const rejected = (await api
      .post(list, { body: { title: "Hi", body: "x" } })
      .catch((e) => e)) as ApiError;
    expect(fieldErrors(rejected).title).toBeDefined();

    const asked = await api.post(list, {
      body: { title: "What is a destructor?", body: "When does it run?" },
      schema: s.questionSchema,
    });
    const thread = `/questions/${asked.id}`;
    const reply = await api.post(`${thread}/answers`, {
      body: { body: "When the object goes away." },
      schema: s.answerSchema,
    });
    await api.post(`${thread}/comments`, { body: { body: "Thanks" }, schema: s.commentSchema });
    await api.post(`/answers/${reply.id}/comments`, { body: { body: "Also delete" } });
    await api.put(`${thread}/accepted-answer`, {
      body: { answerId: reply.id },
      schema: s.acceptedAnswerSchema,
    });
    expect(await status(api.put(`/answers/${reply.id}/vote`, { body: { value: 1 } }))).toBe(403);
    const full = await api.get(thread, { schema: s.threadSchema });
    expect(full).toMatchObject({ answerCount: 1, hasAcceptedAnswer: true });
    await api.delete(`${thread}/accepted-answer`);
    await api.delete(`/answers/${reply.id}`);
    await api.delete(thread);
    expect(await status(api.get(thread))).toBe(404);
  });

  it("votes and removes a vote", async () => {
    const path = `/answers/${answerId(1)}/vote`;
    await expect(
      api.put(path, { body: { value: -1 }, schema: s.voteResultSchema }),
    ).resolves.toMatchObject({ voteScore: 1, userVote: -1 });
    await expect(api.delete(path, { schema: s.voteResultSchema })).resolves.toMatchObject({
      voteScore: 2,
    });
    expect(await status(api.delete(path))).toBe(404);
  });

  it("refuses answers on closed threads", async () => {
    const path = `/questions/${questionId(3)}/answers`;
    expect(await status(api.post(path, { body: { body: "late" } }))).toBe(409);
  });

  it("forces states from the page address", async () => {
    window.history.replaceState(null, "", "/?mock=empty");
    await expect(api.list("/communities")).resolves.toMatchObject({ items: [] });
    window.history.replaceState(null, "", "/?mock=error");
    expect(await status(api.list("/communities"))).toBe(500);
  });

  it("signs up, signs in and out like Better Auth", async () => {
    const post = (path: string, body: object) =>
      fetch(new URL(`/api/v1/auth/${path}`, window.location.origin), {
        method: "POST",
        body: JSON.stringify(body),
      });
    const session = () =>
      fetch(new URL("/api/v1/auth/get-session", window.location.origin)).then((r) => r.json());
    setMockSession(null);
    const credentials = { email: "mock-student@university.edu", password: "password123" };
    expect((await post("sign-in/email", { ...credentials, password: "x" })).status).toBe(401);
    expect((await post("sign-in/email", credentials)).status).toBe(200);
    await post("sign-out", {});
    expect(await session()).toBeNull();
    const signUp = { name: "Zara Ali", email: "zara@university.edu", password: "password123" };
    expect((await post("sign-up/email", signUp)).status).toBe(200);
    expect((await session()).user.name).toBe("Zara Ali");
    expect((await post("sign-up/email", { ...signUp, ...credentials })).status).toBe(422);
  });
});
