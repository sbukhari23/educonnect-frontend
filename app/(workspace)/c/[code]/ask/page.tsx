import type { Metadata } from "next";

import { AskQuestion } from "@/features/qa/components/AskQuestion";

export const metadata: Metadata = { title: "Ask a question" };

export default async function AskPage({ params }: PageProps<"/c/[code]/ask">) {
  const { code } = await params;
  return <AskQuestion code={decodeURIComponent(code)} />;
}
