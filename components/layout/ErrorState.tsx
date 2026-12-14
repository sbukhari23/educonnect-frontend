"use client";

import { TriangleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

import { Button } from "../ui/Button";
import { EmptyState } from "../ui/EmptyState";

/** Body of every error.tsx. The error itself is not shown: it may hold internal details. */
export function ErrorState({ reset }: { reset: () => void }) {
  const router = useRouter();
  return (
    <div role="alert">
      <EmptyState
        icon={TriangleAlert}
        title="Something went wrong"
        description="The page could not be loaded. Check your connection and try again."
        action={
          <Button
            onClick={() =>
              // refresh() asks the server again; reset() alone would replay the same result.
              startTransition(() => {
                router.refresh();
                reset();
              })
            }
          >
            Try again
          </Button>
        }
      />
    </div>
  );
}
