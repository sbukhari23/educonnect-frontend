import type { Metadata } from "next";

import { QuestionList } from "@/features/qa/components/QuestionList";

export const metadata: Metadata = { title: "Questions" };

export default function QuestionsPage() {
  return <QuestionList />;
}
