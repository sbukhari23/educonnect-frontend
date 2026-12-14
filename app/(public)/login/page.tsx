import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return <PagePlaceholder title="Log in" screen="S-05" />;
}
