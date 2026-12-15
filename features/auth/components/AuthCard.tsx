import type { ReactNode } from "react";

/** The narrow column of the public forms: a card from tablet up, plain on phones. */
export function AuthCard({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4 md:rounded-control md:border md:border-border-divider md:bg-surface md:p-8">
      {children}
    </div>
  );
}
