"use client";

import { useState } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { MarkdownEditor } from "@/components/ui/MarkdownEditor";
import { useToast } from "@/components/ui/Toast";
import { userMessage } from "@/lib/api/errors";
import { draftKey, readDraft, removeDraft } from "@/lib/drafts";
import { useDraftSaver } from "@/lib/useDraft";

import { usePostAnswer } from "../api";
import { bodyOnlySchema } from "../schemas";
import { useThreadView } from "./ThreadContext";

const draftSchema = z.object({ body: z.string() });

export function AnswerForm() {
  const { community, thread } = useThreadView();
  const post = usePostAnswer(community.id, thread.id);
  const toast = useToast();
  const key = draftKey("answer", thread.id);
  const [body, setBody] = useState(() => readDraft(key, draftSchema)?.body ?? "");
  const [error, setError] = useState<string>();
  const [failure, setFailure] = useState<string>();
  const draft = useDraftSaver(key, { body });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setFailure(undefined);
    const parsed = bodyOnlySchema.safeParse({ body });
    if (!parsed.success) {
      setError(parsed.error.flatten().fieldErrors.body?.[0]);
      return;
    }
    setError(undefined);
    try {
      await post.mutateAsync(parsed.data.body);
      draft.discard();
      removeDraft(key);
      setBody("");
      toast({ title: "Answer posted", tone: "success" });
    } catch (caught) {
      setFailure(userMessage(caught));
    }
  }

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-3">
      <h2 className="text-h2">Your answer</h2>
      {failure && <InlineAlert tone="danger">{failure}</InlineAlert>}
      <MarkdownEditor
        label="Write your answer"
        required
        value={body}
        onChange={setBody}
        error={error}
      />
      <p role="status" className="text-caption text-content-secondary">
        {draft.saved && "Draft saved on this device."}
      </p>
      <div>
        <Button type="submit" loading={post.isPending}>
          Post answer
        </Button>
      </div>
    </form>
  );
}
