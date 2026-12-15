import type { Metadata } from "next";

import { ResourceLibrary } from "@/features/resources/components/ResourceLibrary";

export const metadata: Metadata = { title: "Resources" };

export default function ResourcesPage() {
  return <ResourceLibrary />;
}
