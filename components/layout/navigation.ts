import {
  Bell,
  GraduationCap,
  House,
  type LucideIcon,
  MessageSquare,
  Shield,
  Users,
} from "lucide-react";

import type { UserRole } from "@/lib/api/types";
import { type Feature, features } from "@/lib/features";
import { routes } from "@/lib/routes";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Hidden until the flag is on. */
  feature?: Feature;
  adminOnly?: boolean;
};

export const homeItem: NavItem = { label: "Home", href: routes.home, icon: House };

const otherItems: NavItem[] = [
  { label: "Study groups", href: "/groups", icon: Users, feature: "groups" },
  { label: "Mentors", href: "/mentors", icon: GraduationCap, feature: "mentorship" },
  { label: "Messages", href: "/messages", icon: MessageSquare, feature: "messaging" },
  { label: "Notifications", href: "/notifications", icon: Bell, feature: "notifications" },
  { label: "Admin", href: routes.adminCommunities, icon: Shield, adminOnly: true },
];

/** Items after "Browse courses" that this user may see. */
export function visibleItems(role: UserRole, flags: Record<Feature, boolean> = features) {
  return otherItems.filter(
    (item) => (!item.feature || flags[item.feature]) && (!item.adminOnly || role === "admin"),
  );
}

export const roleLabels: Record<UserRole, string> = {
  student: "Student",
  peer_mentor: "Peer Mentor",
  admin: "Administrator",
};
