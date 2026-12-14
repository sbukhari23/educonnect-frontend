import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return <PagePlaceholder title="Search" screen="S-15" />;
}
