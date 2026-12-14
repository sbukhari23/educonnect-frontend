import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Resource" };

export default function ResourcePage() {
  return <PagePlaceholder title="Resource" screen="S-26" />;
}
