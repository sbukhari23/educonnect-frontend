import type { Metadata } from "next";

import { BrowseCommunities } from "@/features/communities/components/BrowseCommunities";

export const metadata: Metadata = { title: "Browse courses" };

export default function CommunitiesPage() {
  return <BrowseCommunities />;
}
