import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalDocument } from "@/features/legal/LegalDocument";
import { type LegalDoc, legalDocs } from "@/lib/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legalDocs).map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  return { title: legalDocs[doc as LegalDoc] };
}

export default async function LegalPage({ params }: PageProps<"/legal/[doc]">) {
  const { doc } = await params;
  if (!Object.hasOwn(legalDocs, doc)) notFound();
  return <LegalDocument doc={doc as LegalDoc} />;
}
