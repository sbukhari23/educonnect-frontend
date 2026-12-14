import type { Metadata } from "next";

import { Link } from "@/components/ui/Link";
import { routes } from "@/lib/routes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex flex-col items-center gap-3 p-8 text-center">
      <h1 className="text-h1">Page not found</h1>
      <p className="text-content-secondary">The link may be old or mistyped.</p>
      <Link href={routes.landing} variant="standalone">
        Go to the start page
      </Link>
    </main>
  );
}
