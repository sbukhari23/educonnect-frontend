import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Manage communities" };

export default async function AdminCommunitiesPage() {
  // Checked here as well: layouts are not re-rendered on client navigation.
  await requireAdmin();
  return <PagePlaceholder title="Manage communities" screen="S-47" />;
}
