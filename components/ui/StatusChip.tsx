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

type Props = {
  status: Status;
  /** `lg` for a state that must stand out, such as the accepted answer. */
  size?: "sm" | "lg";
  className?: string;
};

export function StatusChip({ status, size = "sm", className }: Props) {
  const { label, icon: Icon, color } = statuses[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border bg-surface px-2 py-1 text-caption",
        color,
        size === "lg" && "px-3 text-body-sm font-semibold",
        className,
      )}
    >
      <Icon aria-hidden="true" className={size === "lg" ? "size-4" : "size-3"} />
      {label}
    </span>
  );
}
