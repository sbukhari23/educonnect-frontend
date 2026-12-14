import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Account suspended" };

export default function SuspendedPage() {
  return <PagePlaceholder title="Account suspended" screen="S-07" />;
}
