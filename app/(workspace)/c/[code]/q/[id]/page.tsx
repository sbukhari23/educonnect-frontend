import type { Metadata } from "next";

import { QuestionThread } from "@/features/qa/components/QuestionThread";

export const metadata: Metadata = { title: "Question" };

export default async function QuestionPage({ params }: PageProps<"/c/[code]/q/[id]">) {
  const { code, id } = await params;
  return <QuestionThread code={decodeURIComponent(code)} questionId={decodeURIComponent(id)} />;
}
