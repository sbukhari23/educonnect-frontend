import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return <PagePlaceholder title="Home" screen="S-14" />;
}
