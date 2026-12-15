import type { Metadata } from "next";

import { UploadResource } from "@/features/resources/components/UploadResource";

export const metadata: Metadata = { title: "Upload a resource" };

export default async function UploadPage({ params }: PageProps<"/c/[code]/resources/upload">) {
  const { code } = await params;
  return <UploadResource code={decodeURIComponent(code)} />;
}
