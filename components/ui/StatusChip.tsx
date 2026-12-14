import {
  BadgeCheck,
  CircleCheck,
  CircleSlash,
  Clock,
  Lock,
  type LucideIcon,
  Send,
  TriangleAlert,
} from "lucide-react";

import { cn } from "@/lib/cn";

const statuses = {
  published: { label: "Published", icon: Send, color: "border-success text-success" },
  held: { label: "Held for review", icon: TriangleAlert, color: "border-warning text-warning" },
  pending: { label: "Pending", icon: Clock, color: "border-warning text-warning" },
  removed: { label: "Removed", icon: CircleSlash, color: "border-danger text-danger" },
  accepted: { label: "Accepted answer", icon: CircleCheck, color: "border-success text-success" },
  verified: { label: "Mentor-verified", icon: BadgeCheck, color: "border-verified text-verified" },
  closed: {
    label: "Closed",
    icon: Lock,
    color: "border-border-control text-content-secondary",
  },
  locked: {
    label: "Locked",
    icon: Lock,
    color: "border-border-control text-content-secondary",
  },
} satisfies Record<string, { label: string; icon: LucideIcon; color: string }>;

export type Status = keyof typeof statuses;

export function StatusChip({ status, className }: { status: Status; className?: string }) {
  const { label, icon: Icon, color } = statuses[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border bg-surface px-2 py-1 text-caption",
        color,
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3" />
      {label}
    </span>
  );
}
