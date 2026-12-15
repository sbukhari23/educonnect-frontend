"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Textarea } from "@/components/ui/Textarea";
import { TextField } from "@/components/ui/TextField";
import { fieldErrors, userMessage } from "@/lib/api/errors";
import type { Resource } from "@/lib/api/types";
import { POST_BODY_MAX_LENGTH, QUESTION_TITLE_MAX_LENGTH } from "@/lib/limits";

import { useEditResource } from "../api";
import { type ResourceDetails, resourceDetailsSchema } from "../schemas";

export function EditResourceForm({ resource, onDone }: { resource: Resource; onDone: () => void }) {
  const edit = useEditResource(resource.communityId, resource.id);
  const [failure, setFailure] = useState<string>();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResourceDetails>({
    resolver: zodResolver(resourceDetailsSchema),
    defaultValues: { title: resource.title, description: resource.description ?? "" },
  });

  const submit = handleSubmit(async (input) => {
    setFailure(undefined);
    try {
      await edit.mutateAsync({ title: input.title, description: input.description || null });
      onDone();
    } catch (error) {
      const server = fieldErrors(error);
      const known = (["title", "description"] as const).filter((field) => server[field]);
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
        label="Title"
        required
        autoComplete="off"
        hint={`Up to ${QUESTION_TITLE_MAX_LENGTH} characters.`}
        error={errors.title?.message}
        {...register("title")}
      />
      <Textarea
        label="Description"
        required={false}
        limit={POST_BODY_MAX_LENGTH}
        error={errors.description?.message}
        {...register("description")}
      />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={isSubmitting}>
          Save changes
        </Button>
        <Button variant="secondary" onClick={onDone} disabled={isSubmitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
