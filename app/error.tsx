"use client";

import { ErrorState } from "@/components/layout/ErrorState";

// Also catches a failed session check in the workspace and admin layouts.
export default function RootError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main>
      <ErrorState reset={reset} />
    </main>
  );
}
