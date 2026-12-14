import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/layout/PagePlaceholder";
import { isMockMode } from "@/lib/auth/mock";
import { safeNext } from "@/lib/routes";

import { MockSignIn } from "./MockSignIn";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  return (
    <div className="flex flex-col gap-4">
      <PagePlaceholder title="Log in" screen="S-05" />
      {isMockMode() && <MockSignIn next={safeNext(typeof next === "string" ? next : null)} />}
    </div>
  );
}
