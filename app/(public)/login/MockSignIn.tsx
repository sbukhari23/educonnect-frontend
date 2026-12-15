"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { mockAccounts, setMockSession } from "@/lib/auth/mock";

/** Shortcut to the test accounts, shown only with NEXT_PUBLIC_API_MOCK=1. */
export function MockSignIn({ next }: { next: string }) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-3">
      <InlineAlert title="Mock mode">
        No backend is used. Pick a test account, or log in above with mock-student@university.edu
        and any password of 8 characters.
      </InlineAlert>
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
