import type { Metadata } from "next";

import { InlineAlert } from "@/components/ui/InlineAlert";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { isMockMode } from "@/lib/auth/mock";
import { safeNext } from "@/lib/routes";

import { MockSignIn } from "./MockSignIn";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next, reason } = await searchParams;
  const destination = safeNext(typeof next === "string" ? next : null);
  return (
    <AuthCard>
      <h1 className="text-h1 text-content-primary">Log in</h1>
      {reason === "expired" && (
        <InlineAlert tone="warning">Your session has ended. Log in again.</InlineAlert>
      )}
      <LoginForm next={destination} />
      {isMockMode() && <MockSignIn next={destination} />}
    </AuthCard>
  );
}
