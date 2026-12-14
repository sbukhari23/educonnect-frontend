import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Question" };

export default function QuestionPage() {
  return <PagePlaceholder title="Question" screen="S-22" />;
}
