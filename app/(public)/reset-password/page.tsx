import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { features } from "@/lib/features";

export const metadata: Metadata = { title: "Reset password" };

export default function ResetPasswordPage() {
  if (!features.passwordReset) notFound();
  return <PagePlaceholder title="Reset password" screen="S-06" />;
}
