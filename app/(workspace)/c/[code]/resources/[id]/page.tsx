import type { Metadata } from "next";

import { ResourceDetail } from "@/features/resources/components/ResourceDetail";

export const metadata: Metadata = { title: "Resource" };

export default async function ResourcePage({ params }: PageProps<"/c/[code]/resources/[id]">) {
  const { code, id } = await params;
  return <ResourceDetail code={decodeURIComponent(code)} id={decodeURIComponent(id)} />;
}
