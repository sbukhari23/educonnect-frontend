"use client";

import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { userMessage } from "@/lib/api/errors";
import type { CommunitySummary } from "@/lib/api/types";

import { useMembership } from "../api";

type Props = { community: Pick<CommunitySummary, "id" | "code"> };

export function JoinButton({ community }: Props) {
  const membership = useMembership(community.id);
  const toast = useToast();
  return (
    <Button
      aria-label={`Join ${community.code}`}
      loading={membership.isPending}
      onClick={() =>
        membership.mutate(true, {
          onSuccess: () => toast({ title: `Joined ${community.code}`, tone: "success" }),
          onError: (error) =>
            toast({ title: "Could not join", description: userMessage(error), tone: "danger" }),
        })
      }
    >
      Join
    </Button>
  );
}

export function LeaveButton({ community }: Props) {
  const membership = useMembership(community.id);
  const toast = useToast();
  return (
    <ConfirmDialog
      trigger={<Button variant="secondary">Leave community</Button>}
      title={`Leave ${community.code}?`}
      description="Your posts will stay visible. You can join again at any time."
      confirmLabel="Leave"
      onConfirm={async () => {
        await membership.mutateAsync(false);
        toast({ title: `Left ${community.code}`, tone: "info" });
      }}
    />
  );
}
