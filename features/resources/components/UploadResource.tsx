"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { buttonVariants } from "@/components/ui/button-variants";
import { EmptyState } from "@/components/ui/EmptyState";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { Textarea } from "@/components/ui/Textarea";
import { TextField } from "@/components/ui/TextField";
import { useToast } from "@/components/ui/Toast";
import { useCommunityByCode } from "@/features/communities/api";
import { JoinButton } from "@/features/communities/components/MembershipButtons";
import { ApiError, fieldErrors, userMessage } from "@/lib/api/errors";
import type { CommunitySummary, Resource } from "@/lib/api/types";
import { isCancelled } from "@/lib/api/upload";
import { draftKey, readDraft } from "@/lib/drafts";
import { POST_BODY_MAX_LENGTH, QUESTION_TITLE_MAX_LENGTH } from "@/lib/limits";
import { routes } from "@/lib/routes";
import { useDraftSaver } from "@/lib/useDraft";

import { useCreateResource, useDeleteResource, useUploadResourceFile } from "../api";
import { type ResourceDetails, resourceDetailsSchema, resourceDraftSchema } from "../schemas";

function DetailsStep({
  community,
  onCreated,
}: {
  community: CommunitySummary;
  onCreated: (resource: Resource, draftDiscard: () => void) => void;
}) {
  const create = useCreateResource(community.id);
  const key = draftKey("resource", community.id);
  const [restored] = useState(() => readDraft(key, resourceDraftSchema));
  const [failure, setFailure] = useState<string>();
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResourceDetails>({
    resolver: zodResolver(resourceDetailsSchema),
    defaultValues: restored ?? { title: "", description: "" },
  });
  const values = useWatch({ control });
  const draft = useDraftSaver(key, {
    title: values.title ?? "",
    description: values.description ?? "",
  });

  const submit = handleSubmit(async (input) => {
    setFailure(undefined);
    try {
      const resource = await create.mutateAsync({
        title: input.title,
        description: input.description || undefined,
      });
      onCreated(resource, draft.discard);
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
      {restored && <InlineAlert tone="info">We restored the details you were writing.</InlineAlert>}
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
        hint="What is in the file, and which topic or week it covers."
        error={errors.description?.message}
        {...register("description")}
      />
      <p role="status" className="text-caption text-content-secondary">
        {draft.saved && "Draft saved on this device."}
      </p>
      <div>
        <Button type="submit" loading={isSubmitting}>
          Continue
        </Button>
      </div>
    </form>
  );
}

function FileStep({
  community,
  resource,
  onFinished,
}: {
  community: CommunitySummary;
  resource: Resource;
  onFinished: () => void;
}) {
  const router = useRouter();
  const toast = useToast();
  const upload = useUploadResourceFile(community.id, resource.id);
  const remove = useDeleteResource(community.id, resource.id);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number>();
  const [problem, setProblem] = useState<{ message: string; retry: boolean }>();
  const controller = useRef<AbortController>(null);
  const uploading = progress !== undefined;

  async function send() {
    if (!file) return;
    setProblem(undefined);
    setProgress(0);
    controller.current = new AbortController();
    try {
      await upload.mutateAsync({
        file,
        onProgress: setProgress,
        signal: controller.current.signal,
      });
      onFinished();
      toast({ title: "Resource published", tone: "success" });
      router.push(routes.resource(community.code, resource.id));
    } catch (error) {
      setProgress(undefined);
      if (isCancelled(error)) {
        setProblem({ message: "Upload cancelled. Your details are saved.", retry: true });
      } else if (error instanceof ApiError && [400, 409, 413].includes(error.status ?? 0)) {
        // The same file would be refused again, so no retry.
        setProblem({ message: fieldErrors(error).file ?? userMessage(error), retry: false });
      } else {
        setProblem({ message: "Upload failed. Your details are saved. Retry.", retry: true });
      }
    }
  }

  async function discard() {
    // Removes the unfinished record so it does not linger without a file.
    await remove.mutateAsync().catch(() => undefined);
    router.push(routes.resources(community.code));
  }

  return (
    <div className="flex flex-col gap-4">
      <InlineAlert tone="success" title="Details saved">
        {resource.title}. Now choose the file.
      </InlineAlert>
      <FileDropzone
        label="File"
        file={file}
        onFileChange={(next) => {
          setFile(next);
          setProblem(undefined);
        }}
        error={problem?.message}
        progress={progress}
      />
      <div className="flex flex-col gap-3 md:flex-row">
        {uploading ? (
          <Button variant="secondary" onClick={() => controller.current?.abort()}>
            Cancel upload
          </Button>
        ) : (
          <>
            <Button onClick={send} disabled={!file}>
              {problem?.retry ? "Retry upload" : "Publish resource"}
            </Button>
            <Button variant="secondary" onClick={discard} loading={remove.isPending}>
              Cancel
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

function UploadFlow({ community }: { community: CommunitySummary }) {
  const [created, setCreated] = useState<{ resource: Resource; discard: () => void }>();
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <Breadcrumbs
        items={[
          { label: community.code, href: routes.community(community.code) },
          { label: "Resources", href: routes.resources(community.code) },
          { label: "Upload" },
        ]}
      />
      <h1 className="text-h1">Upload a resource</h1>
      <p role="status" className="text-body-sm text-content-secondary">
        {created ? "Step 2 of 2: File" : "Step 1 of 2: Details"}
      </p>
      {created ? (
        <FileStep community={community} resource={created.resource} onFinished={created.discard} />
      ) : (
        <DetailsStep
          community={community}
          onCreated={(resource, discard) => setCreated({ resource, discard })}
        />
      )}
    </div>
  );
}

export function UploadResource({ code }: { code: string }) {
  const query = useCommunityByCode(code);
  return (
    <QueryBoundary query={query} loadingLabel="Loading course" loadingRows={3}>
      {(community) =>
        community.isMember && community.status === "active" ? (
          <UploadFlow community={community} />
        ) : (
          <EmptyState
            icon={Lock}
            title={
              community.status === "archived"
                ? `${community.code} is archived`
                : `Join ${community.code} to upload`
            }
            description={
              community.status === "archived"
                ? "Archived courses cannot receive new resources."
                : "Only members can share material in a course."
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
