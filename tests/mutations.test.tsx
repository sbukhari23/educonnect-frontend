import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useMembership } from "@/features/communities/api";
import { applyAccept, applyVote, useVote } from "@/features/qa/api";
import { keys } from "@/lib/api/keys";
import { makeQueryClient } from "@/lib/api/query-client";
import type { CommunitySummary, Thread } from "@/lib/api/types";

import { queryWrapper } from "./query";

const thread = {
  id: "q",
  voteScore: 3,
  hasAcceptedAnswer: false,
  answers: [
    { id: "a", voteScore: 3, userVote: null, isAccepted: false, acceptedAt: null },
    { id: "b", voteScore: 0, userVote: null, isAccepted: false, acceptedAt: null },
  ],
} as unknown as Thread;

const community = { id: "c", isMember: false, memberCount: 4 } as CommunitySummary;

/** A request that stays open until the test answers it. */
function pendingFetch() {
  let answer!: (response: Response) => void;
  vi.stubGlobal(
    "fetch",
    vi.fn(() => new Promise<Response>((resolve) => (answer = resolve))),
  );
  return (status: number) => answer(new Response("{}", { status }));
}

afterEach(() => vi.unstubAllGlobals());

describe("optimistic changes", () => {
  it("adds, switches and removes a vote", () => {
    const up = applyVote(thread, "a", 1);
    expect([up.voteScore, up.answers[0]!.voteScore, up.answers[0]!.userVote]).toEqual([4, 4, 1]);
    const down = applyVote(up, "a", -1);
    expect([down.voteScore, down.answers[0]!.userVote]).toEqual([2, -1]);
    const none = applyVote(down, "a", 0);
    expect([none.voteScore, none.answers[0]!.userVote]).toEqual([3, null]);
  });

  it("keeps only one accepted answer", () => {
    const next = applyAccept(applyAccept(thread, "a"), "b");
    expect(next.answers.map((a) => a.isAccepted)).toEqual([false, true]);
    expect(applyAccept(next, null).hasAcceptedAnswer).toBe(false);
  });

  it("shows a vote at once and rolls it back when refused", async () => {
    const answer = pendingFetch();
    const client = makeQueryClient();
    client.setQueryData(keys.questions.thread("q"), thread);
    const { result } = renderHook(() => useVote("c", "q"), { wrapper: queryWrapper(client) });
    act(() => result.current.mutate({ answerId: "a", value: 1 }));
    const score = () => client.getQueryData<Thread>(keys.questions.thread("q"))!.voteScore;
    await waitFor(() => expect(score()).toBe(4));
    await act(async () => answer(403));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(score()).toBe(3);
  });

  it("joins at once in the community and in lists, and rolls back", async () => {
    const answer = pendingFetch();
    const client = makeQueryClient();
    const meta = { page: 1, limit: 20, total: 1 };
    client.setQueryData(keys.communities.detail("c"), community);
    client.setQueryData(keys.communities.list({}), { items: [community], meta });
    const { result } = renderHook(() => useMembership("c"), { wrapper: queryWrapper(client) });
    act(() => result.current.mutate(true));
    const detail = () => client.getQueryData<CommunitySummary>(keys.communities.detail("c"))!;
    await waitFor(() => expect(detail().memberCount).toBe(5));
    expect(
      client.getQueryData<{ items: CommunitySummary[] }>(keys.communities.list({}))!.items[0],
    ).toMatchObject({ isMember: true });
    await act(async () => answer(409));
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(detail()).toEqual(community);
  });
});
