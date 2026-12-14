import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Upload a resource" };

export default function UploadPage() {
  return <PagePlaceholder title="Upload a resource" screen="S-25" />;
}
