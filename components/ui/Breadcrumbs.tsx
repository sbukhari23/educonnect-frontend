import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/cn";

import { BackLink } from "./BackLink";
import { Link } from "./Link";

export type Crumb = { label: string; href?: string };

/** A Back button and the trail. The last item is the current page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const parent = items.slice(0, -1).findLast((item) => item.href)?.href;
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-col gap-1", className)}>
      {parent && <BackLink href={parent} />}
      <ol className="flex flex-wrap items-center gap-2 text-body-sm">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${index}-${item.label}`} className="flex min-w-0 items-center gap-2">
              {item.href && !last ? (
                <Link href={item.href} variant="standalone">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={cn("break-words")}>
                  {item.label}
                </span>
              )}
              {!last && (
                <ChevronRight aria-hidden="true" className="size-3 text-content-secondary" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
