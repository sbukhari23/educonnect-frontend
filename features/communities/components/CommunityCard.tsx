import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { Link } from "@/components/ui/Link";
import type { CommunitySummary } from "@/lib/api/types";
import { routes } from "@/lib/routes";

import { JoinButton } from "./MembershipButtons";

export function CommunityCard({ community }: { community: CommunitySummary }) {
  return (
    <Card as="li" className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <p className="text-caption font-semibold text-content-secondary">{community.code}</p>
        <h2 className="text-h3">{community.name}</h2>
        {community.description && (
          <p className="line-clamp-2 text-body-sm text-content-secondary">
            {community.description}
          </p>
        )}
      </div>
      <p className="text-body-sm text-content-secondary">
        {community.memberCount} {community.memberCount === 1 ? "member" : "members"}
      </p>
      <div className="mt-auto flex">
        {community.isMember ? (
          <Link
            href={routes.community(community.code)}
            aria-label={`Open ${community.code}`}
            variant="button"
            className={buttonVariants({ variant: "secondary" })}
          >
            Open
          </Link>
        ) : (
          <JoinButton community={community} />
        )}
      </div>
    </Card>
  );
}
