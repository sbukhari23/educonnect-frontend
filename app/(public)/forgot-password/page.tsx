import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { features } from "@/lib/features";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  if (!features.passwordReset) notFound();
  return <PagePlaceholder title="Forgot password" screen="S-06" />;
}
