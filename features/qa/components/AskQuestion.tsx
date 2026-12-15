"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { buttonVariants } from "@/components/ui/button-variants";
import { EmptyState } from "@/components/ui/EmptyState";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { MarkdownEditor } from "@/components/ui/MarkdownEditor";
import { TextField } from "@/components/ui/TextField";
import { useToast } from "@/components/ui/Toast";
import { useCommunityByCode } from "@/features/communities/api";
import { JoinButton } from "@/features/communities/components/MembershipButtons";
import { fieldErrors, userMessage } from "@/lib/api/errors";
import type { CommunitySummary } from "@/lib/api/types";
import { draftKey, readDraft } from "@/lib/drafts";
import { QUESTION_TITLE_MAX_LENGTH, QUESTION_TITLE_MIN_LENGTH } from "@/lib/limits";
import { routes } from "@/lib/routes";
import { useDraftSaver } from "@/lib/useDraft";

import { useAskQuestion } from "../api";
import { draftSchema, questionSchema, type QuestionValues } from "../schemas";

function AskForm({ community }: { community: CommunitySummary }) {
  const router = useRouter();
  const toast = useToast();
  const prefill = useSearchParams().get("title") ?? "";
  const ask = useAskQuestion(community.id);
  const key = draftKey("question", community.id);
  const [restored] = useState(() => readDraft(key, draftSchema));
  const [failure, setFailure] = useState<string>();
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuestionValues>({
    resolver: zodResolver(questionSchema),
    defaultValues: restored ?? { title: prefill.slice(0, QUESTION_TITLE_MAX_LENGTH), body: "" },
  });
  const values = useWatch({ control }) as QuestionValues;
  const draft = useDraftSaver(key, { title: values.title ?? "", body: values.body ?? "" });

  const submit = handleSubmit(async (input) => {
    setFailure(undefined);
    try {
      const question = await ask.mutateAsync(input);
      draft.discard();
      toast({ title: "Question posted", tone: "success" });
      router.push(routes.question(community.code, question.id));
    } catch (error) {
      const server = fieldErrors(error);
      const known = (["title", "body"] as const).filter((field) => server[field]);
      known.forEach((field, index) =>
        setError(field, { message: server[field] }, { shouldFocus: index === 0 }),
      );
      if (known.length === 0) setFailure(userMessage(error));
    }
  });

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <Breadcrumbs
        items={[
          { label: community.code, href: routes.community(community.code) },
          { label: "Ask a question" },
        ]}
      />
      <h1 className="text-h1">Ask a question</h1>
      <p className="text-body-sm text-content-secondary">
        Your question is published at once. Read the{" "}
        <Link href={routes.legal("guidelines")} target="_blank">
          community guidelines
          <span className="sr-only"> (opens in a new tab)</span>
        </Link>{" "}
        first.
      </p>
      {restored && <InlineAlert tone="info">We restored the draft you were writing.</InlineAlert>}
      <form noValidate onSubmit={submit} className="flex flex-col gap-4">
        {failure && <InlineAlert tone="danger">{failure}</InlineAlert>}
        <TextField
          label="Title"
          required
          hint={`${QUESTION_TITLE_MIN_LENGTH} to ${QUESTION_TITLE_MAX_LENGTH} characters. Say what you are stuck on.`}
          autoComplete="off"
          error={errors.title?.message}
          {...register("title")}
        />
        <Controller
          control={control}
          name="body"
          render={({ field }) => (
            <MarkdownEditor
              label="Details"
              required
              hint="Say what you tried and what you expected."
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.body?.message}
            />
          )}
        />
        <p role="status" className="text-caption text-content-secondary">
          {draft.saved && "Draft saved on this device."}
        </p>
        <div className="flex flex-col gap-3 md:flex-row">
          <Button type="submit" loading={isSubmitting}>
            Post question
          </Button>
          <Link
            href={routes.community(community.code)}
            variant="button"
            className={buttonVariants({ variant: "secondary" })}
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export function AskQuestion({ code }: { code: string }) {
  const query = useCommunityByCode(code);
  return (
    <QueryBoundary query={query} loadingLabel="Loading course" loadingRows={3}>
      {(community) =>
        community.isMember && community.status === "active" ? (
          <AskForm community={community} />
        ) : (
          <EmptyState
            icon={Lock}
            title={
              community.status === "archived"
                ? `${community.code} is archived`
                : `Join ${community.code} to ask a question`
            }
            description={
              community.status === "archived"
                ? "Archived courses cannot receive new questions."
                : "Only members can post in a course."
            }
            action={
              community.status === "archived" ? (
                <Link
                  href={routes.community(community.code)}
                  variant="button"
                  className={buttonVariants()}
                >
                  Back to the course
                </Link>
              ) : (
                <JoinButton community={community} />
              )
            }
          />
        )
      }
    </QueryBoundary>
  );
}
