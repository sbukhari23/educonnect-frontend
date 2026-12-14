import { Lock } from "lucide-react";
import type { Metadata } from "next";

import { Link } from "@/components/ui/Link";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { SuspensionReason } from "@/features/auth/components/SuspensionReason";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Account suspended" };

export default function SuspendedPage() {
  return (
    <AuthCard>
      <Lock aria-hidden="true" className="size-12 self-center text-content-primary" />
      <h1 className="text-center text-h1 text-content-primary">Your account is suspended</h1>
      <SuspensionReason />
      <p className="text-body">
        You cannot use EduConnect while your account is suspended. If you think this is a mistake,
        contact an administrator.
      </p>
      <p>
        <Link href={routes.legal("guidelines")} variant="standalone">
          Read the community guidelines
        </Link>
      </p>
    </AuthCard>
  );
}
