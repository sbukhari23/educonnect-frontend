"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "@/lib/api/client";
import { invalidate, invalidates, optimisticUpdate } from "@/lib/api/invalidation";
import { keys } from "@/lib/api/keys";
import {
  acceptedAnswerSchema,
  answerSchema,
  commentSchema,
  questionSchema,
  threadSchema,
  threadStateSchema,
  voteResultSchema,
} from "@/lib/api/schemas";
import type {
  ListQuestionsQuery,
  QuestionBody,
  Thread,
  ThreadState,
  VoteValue,
} from "@/lib/api/types";

export function useQuestions(communityId: string, query: ListQuestionsQuery = {}) {
  return useQuery({
    queryKey: keys.questions.list(communityId, query),
    queryFn: ({ signal }) =>
      api.list(`/communities/${communityId}/questions`, {
        query,
        schema: questionSchema,
        signal,
      }),
  });
}

export function useThread(questionId: string) {
  return useQuery({
    queryKey: keys.questions.thread(questionId),
    queryFn: ({ signal }) => api.get(`/questions/${questionId}`, { schema: threadSchema, signal }),
  });
}

export function useAskQuestion(communityId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (body: QuestionBody) =>
      api.post(`/communities/${communityId}/questions`, { body, schema: questionSchema }),
    onSuccess: () => invalidate(client, invalidates.question(communityId)),
  });
}

/** A write inside one thread: the thread and the community's lists are fetched again. */
function useThreadWrite<V, R>(
  communityId: string,
  questionId: string,
  mutationFn: (variables: V) => Promise<R>,
) {
  const client = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => invalidate(client, invalidates.thread(communityId, questionId)),
  });
}

export const useEditQuestion = (communityId: string, questionId: string) =>
  useThreadWrite(communityId, questionId, (body: Partial<QuestionBody>) =>
    api.patch(`/questions/${questionId}`, { body, schema: questionSchema }),
  );

export function useDeleteQuestion(communityId: string, questionId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => api.delete(`/questions/${questionId}`),
    onSuccess: () => {
      // Removed, not refetched: the thread now answers 404.
      client.removeQueries({ queryKey: keys.questions.thread(questionId) });
      return invalidate(client, invalidates.question(communityId));
    },
  });
}

export const useSetThreadState = (communityId: string, questionId: string) =>
  useThreadWrite(communityId, questionId, (threadState: ThreadState) =>
    api.patch(`/questions/${questionId}/state`, {
      body: { threadState },
      schema: threadStateSchema,
    }),
  );

export const usePostAnswer = (communityId: string, questionId: string) =>
  useThreadWrite(communityId, questionId, (body: string) =>
    api.post(`/questions/${questionId}/answers`, { body: { body }, schema: answerSchema }),
  );

/** Comments on the question, or on an answer when `answerId` is given. */
export const usePostComment = (communityId: string, questionId: string) =>
  useThreadWrite(
    communityId,
    questionId,
    ({ body, answerId }: { body: string; answerId?: string }) =>
      api.post(answerId ? `/answers/${answerId}/comments` : `/questions/${questionId}/comments`, {
        body: { body },
        schema: commentSchema,
      }),
  );

export const useEditAnswer = (communityId: string, questionId: string) =>
  useThreadWrite(communityId, questionId, ({ id, body }: { id: string; body: string }) =>
    api.patch(`/answers/${id}`, { body: { body }, schema: answerSchema }),
  );

export const useDeleteAnswer = (communityId: string, questionId: string) =>
  useThreadWrite(communityId, questionId, (id: string) => api.delete(`/answers/${id}`));

export const useEditComment = (communityId: string, questionId: string) =>
  useThreadWrite(communityId, questionId, ({ id, body }: { id: string; body: string }) =>
    api.patch(`/comments/${id}`, { body: { body }, schema: commentSchema }),
  );

export const useDeleteComment = (communityId: string, questionId: string) =>
  useThreadWrite(communityId, questionId, (id: string) => api.delete(`/comments/${id}`));

/** The thread as it will look once the vote is saved. `value` 0 removes the vote. */
export function applyVote(thread: Thread, answerId: string, value: VoteValue | 0): Thread {
  let change = 0;
  const answers = thread.answers.map((answer) => {
    if (answer.id !== answerId) return answer;
    change = value - (answer.userVote ?? 0);
    return { ...answer, userVote: value || null, voteScore: answer.voteScore + change };
  });
  return { ...thread, answers, voteScore: thread.voteScore + change };
}

export function useVote(communityId: string, questionId: string) {
  const client = useQueryClient();
  return useMutation({
    // One vote at a time, so quick presses reach the server in order.
    scope: { id: `vote-${questionId}` },
    mutationFn: ({ answerId, value }: { answerId: string; value: VoteValue | 0 }) =>
      value === 0
        ? api.delete(`/answers/${answerId}/vote`, { schema: voteResultSchema })
        : api.put(`/answers/${answerId}/vote`, { body: { value }, schema: voteResultSchema }),
    onMutate: ({ answerId, value }) =>
      optimisticUpdate<Thread>(client, keys.questions.thread(questionId), (thread) =>
        applyVote(thread, answerId, value),
      ),
    onError: (_error, _vote, undo) => undo?.(),
    onSettled: () => invalidate(client, invalidates.thread(communityId, questionId)),
  });
}

/** Marks `answerId` as accepted, or clears the accepted answer when null. */
export function applyAccept(thread: Thread, answerId: string | null): Thread {
  return {
    ...thread,
    hasAcceptedAnswer: answerId !== null,
    answers: thread.answers.map((answer) => {
      const isAccepted = answer.id === answerId;
      if (isAccepted === answer.isAccepted) return answer;
      return { ...answer, isAccepted, acceptedAt: isAccepted ? new Date().toISOString() : null };
    }),
  };
}

export function useAcceptAnswer(communityId: string, questionId: string) {
  const client = useQueryClient();
  const path = `/questions/${questionId}/accepted-answer`;
  return useMutation({
    scope: { id: `accept-${questionId}` },
    mutationFn: async (answerId: string | null) => {
      if (answerId === null) await api.delete(path);
      else await api.put(path, { body: { answerId }, schema: acceptedAnswerSchema });
    },
    onMutate: (answerId) =>
      optimisticUpdate<Thread>(client, keys.questions.thread(questionId), (thread) =>
        applyAccept(thread, answerId),
      ),
    onError: (_error, _answerId, undo) => undo?.(),
    onSettled: () => invalidate(client, invalidates.thread(communityId, questionId)),
  });
}
