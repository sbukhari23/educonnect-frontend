import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Create your account" };

export default function RegisterPage() {
  return <PagePlaceholder title="Create your account" screen="S-02" />;
}
