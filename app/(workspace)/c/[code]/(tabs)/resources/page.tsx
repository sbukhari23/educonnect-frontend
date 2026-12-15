import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ResourceLibrary } from "@/features/resources/components/ResourceLibrary";
import { features } from "@/lib/features";

export const metadata: Metadata = { title: "Resources" };

export default function ResourcesPage() {
  if (!features.resources) notFound();
  return <ResourceLibrary />;
}
