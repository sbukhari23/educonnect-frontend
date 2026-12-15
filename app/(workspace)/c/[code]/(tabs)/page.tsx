import type { Metadata } from "next";

export const metadata: Metadata = { title: "Questions" };

export default function QuestionsPage() {
  return <p className="text-body text-content-secondary">Questions are listed here.</p>;
}
