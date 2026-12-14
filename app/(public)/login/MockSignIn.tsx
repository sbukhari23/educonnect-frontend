"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { mockAccounts, setMockSession } from "@/lib/auth/mock";

/** Shown only with NEXT_PUBLIC_API_MOCK=1, until the log in screen is built (P5.1). */
export function MockSignIn({ next }: { next: string }) {
  const router = useRouter();
  return (
    <div className="flex max-w-md flex-col gap-3">
      <InlineAlert title="Mock mode">No backend is used. Pick a test account.</InlineAlert>
      {mockAccounts.map((account) => (
        <Button
          key={account}
          variant="secondary"
          onClick={() => {
            setMockSession(account);
            router.push(next);
            router.refresh();
          }}
        >
          Sign in as {account}
        </Button>
      ))}
    </div>
  );
}
