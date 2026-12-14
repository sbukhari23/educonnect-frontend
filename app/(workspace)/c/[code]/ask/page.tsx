import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Ask a question" };

export default function AskPage() {
  return <PagePlaceholder title="Ask a question" screen="S-21" />;
}
