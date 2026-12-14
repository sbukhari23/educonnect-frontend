import type { ReactNode } from "react";

import { type legalDocs, routes } from "@/lib/routes";

import { buttonVariants } from "../ui/button-variants";
import { Link } from "../ui/Link";
import { Logo } from "./Logo";
import { SkipLink } from "./SkipLink";

const legalLinks = [
  { doc: "terms", label: "Terms" },
  { doc: "privacy", label: "Privacy" },
  { doc: "guidelines", label: "Guidelines" },
] as const satisfies readonly { doc: keyof typeof legalDocs; label: string }[];

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header className="border-b border-border-divider bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <Logo href={routes.landing} />
          <nav aria-label="Account" className="flex gap-2">
            <Link
              href={routes.login}
              variant="button"
              className={buttonVariants({ variant: "ghost" })}
            >
              Log in
            </Link>
            <Link href={routes.register} variant="button" className={buttonVariants()}>
              Register
            </Link>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-8">
        {children}
      </main>
      <footer className="border-t border-border-divider">
        <nav aria-label="Legal" className="flex flex-wrap justify-center gap-6 p-4">
          {legalLinks.map(({ doc, label }) => (
            <Link key={doc} href={routes.legal(doc)} variant="standalone">
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}
