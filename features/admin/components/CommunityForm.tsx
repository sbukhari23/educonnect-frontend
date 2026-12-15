"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Textarea } from "@/components/ui/Textarea";
import { TextField } from "@/components/ui/TextField";
import { useCreateCommunity, useUpdateCommunity } from "@/features/communities/api";
import { ApiError, fieldErrors, userMessage } from "@/lib/api/errors";
import type { CommunityRecord } from "@/lib/api/types";
import { COMMUNITY_DESCRIPTION_MAX_LENGTH } from "@/lib/limits";

import { communityFormSchema, type CommunityFormValues } from "../schemas";

const fields = ["code", "name", "description"] as const;

type Props = { community?: CommunityRecord; onDone: (saved: CommunityRecord) => void };

export function CommunityForm({ community, onDone }: Props) {
  const create = useCreateCommunity();
  const update = useUpdateCommunity(community?.id ?? "");
  const [failure, setFailure] = useState<string>();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CommunityFormValues>({
    resolver: zodResolver(communityFormSchema),
    defaultValues: {
      code: community?.code ?? "",
      name: community?.name ?? "",
      description: community?.description ?? "",
    },
  });

  const submit = handleSubmit(async (values) => {
    setFailure(undefined);
    const body = { ...values, code: values.code.toUpperCase() };
    try {
      onDone(
        community
          ? await update.mutateAsync({ ...body, description: body.description || null })
          : await create.mutateAsync({ ...body, description: body.description || undefined }),
      );
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError(
          "code",
          { message: "Another course already uses this code." },
          { shouldFocus: true },
        );
        return;
      }
      const server = fieldErrors(error);
      const known = fields.filter((field) => server[field]);
      known.forEach((field, index) =>
        setError(field, { message: server[field] }, { shouldFocus: index === 0 }),
      );
      if (known.length === 0) setFailure(userMessage(error));
    }
  });

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      {failure && <InlineAlert tone="danger">{failure}</InlineAlert>}
      <TextField
        label="Course code"
        required
        hint="For example CS-212."
        autoComplete="off"
        error={errors.code?.message}
        {...register("code")}
      />
      <TextField
        label="Course name"
        required
        autoComplete="off"
        error={errors.name?.message}
        {...register("name")}
      />
      <Textarea
        label="Description"
        required={false}
        limit={COMMUNITY_DESCRIPTION_MAX_LENGTH}
        error={errors.description?.message}
        {...register("description")}
      />
      <Button type="submit" loading={isSubmitting} fullWidth>
        {community ? "Save changes" : "Create course"}
      </Button>
    </form>
  );
}
