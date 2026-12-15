import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { UploadResource } from "@/features/resources/components/UploadResource";
import { features } from "@/lib/features";

export const metadata: Metadata = { title: "Upload a resource" };

export default async function UploadPage({ params }: PageProps<"/c/[code]/resources/upload">) {
  if (!features.resources) notFound();
  const { code } = await params;
  return <UploadResource code={decodeURIComponent(code)} />;
}
