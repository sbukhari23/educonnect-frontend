import { roleLabels } from "@/components/layout/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { RelativeTime } from "@/components/ui/RelativeTime";
import type { PostAuthor } from "@/lib/api/types";

type Props = {
  author: PostAuthor;
  createdAt: string;
  isEdited: boolean;
  /** What the author did, so a question, answer and comment read differently. */
  verb: "asked" | "answered" | "commented";
  /** Shown after the name, for example "You". */
  suffix?: string;
};

/** Who wrote a post and when. Peer Mentors are named in words, not by colour. */
export function PostMeta({ author, createdAt, isEdited, verb, suffix }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-content-secondary">
      <Avatar name={author.name} decorative />
      <span className="font-semibold text-content-primary">
        {author.name}
        {suffix && ` (${suffix})`}
      </span>
      {author.role !== "student" && <span>{roleLabels[author.role]}</span>}
      <span>{verb}</span>
      <RelativeTime date={createdAt} />
      {isEdited && (
        <>
          <span aria-hidden="true">·</span>
          <span>Edited</span>
        </>
      )}
    </div>
  );
}
