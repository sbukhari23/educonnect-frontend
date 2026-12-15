import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ResourceDetail } from "@/features/resources/components/ResourceDetail";
import { features } from "@/lib/features";

export const metadata: Metadata = { title: "Resource" };

export default async function ResourcePage({ params }: PageProps<"/c/[code]/resources/[id]">) {
  if (!features.resources) notFound();
  const { code, id } = await params;
  return <ResourceDetail code={decodeURIComponent(code)} id={decodeURIComponent(id)} />;
}
