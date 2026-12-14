"use client";

import { useState } from "react";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Skeleton, SkeletonList } from "@/components/ui/Skeleton";
import { Spinner } from "@/components/ui/Spinner";
import { Tag } from "@/components/ui/Tag";

export function DisplayDemo() {
  const [tags, setTags] = useState(["c++", "polymorphism"]);
  return (
    <div className="flex flex-col gap-4">
      <Card as="article">
        <h3 className="text-h3">How do virtual functions work?</h3>
        <p className="text-body-sm text-content-secondary">A card with plain content.</p>
      </Card>
      <div className="flex flex-wrap items-center gap-3">
        <Avatar name="Ayesha Khan" />
        <Avatar name="Hira Malik" online />
        <Avatar name="Bilal Ahmed" size="lg" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <Tag key={tag} onRemove={() => setTags(tags.filter((t) => t !== tag))}>
            {tag}
          </Tag>
        ))}
        <Tag ai>inheritance</Tag>
        <Tag>recursion</Tag>
      </div>
      <Card>
        <EmptyState
          headingLevel={3}
          title="No questions yet"
          description="Be the first to ask in this community."
          action={<Button>Ask a question</Button>}
        />
      </Card>
      <SkeletonList rows={2} label="Loading questions" />
      <Skeleton className="size-16 rounded-full" />
      <Spinner label="Loading answers" />
      <ProgressBar label="Uploading notes.pdf" value={60} />
    </div>
  );
}
