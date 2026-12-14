"use client";

import { useState } from "react";

import { FileDropzone } from "@/components/ui/FileDropzone";
import { MarkdownEditor } from "@/components/ui/MarkdownEditor";
import { type Vote, VoteControl } from "@/components/ui/VoteControl";

export function DomainDemo() {
  const [file, setFile] = useState<File | null>(null);
  const [vote, setVote] = useState<Vote>(0);
  const [body, setBody] = useState(
    "The method of the **actual object** runs.\n\n```\nvirtual void draw();\n```",
  );
  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <div className="flex gap-8">
        <VoteControl score={8 + vote} vote={vote} onVote={setVote} />
        <VoteControl
          score={2}
          vote={0}
          onVote={() => {}}
          disabledReason="You cannot vote on your own answer."
        />
      </div>
      <MarkdownEditor
        label="Your answer"
        value={body}
        onChange={setBody}
        placeholder="Write your answer. Code blocks are supported."
      />
      <FileDropzone label="File" file={file} onFileChange={setFile} />
      <FileDropzone label="Uploading" file={null} onFileChange={() => {}} progress={40} />
      <FileDropzone
        label="Failed upload"
        file={null}
        onFileChange={() => {}}
        error="Upload failed. Your details are saved."
      />
    </div>
  );
}
