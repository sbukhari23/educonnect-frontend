import type { Metadata } from "next";

import { AuthCard } from "@/features/auth/components/AuthCard";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export const metadata: Metadata = { title: "Create your account" };

export default function RegisterPage() {
  return (
    <AuthCard>
      <h1 className="text-h1 text-content-primary">Create your account</h1>
      <RegisterForm />
    </AuthCard>
  );
}
