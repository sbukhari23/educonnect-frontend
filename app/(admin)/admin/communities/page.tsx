import type { Metadata } from "next";

import { AdminCommunities } from "@/features/admin/components/AdminCommunities";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Manage courses" };

export default async function AdminCommunitiesPage() {
  // Checked here as well: layouts are not re-rendered on client navigation.
  await requireAdmin();
  return <AdminCommunities />;
}
