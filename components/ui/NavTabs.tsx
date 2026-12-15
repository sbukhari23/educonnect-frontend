"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";

import { Link } from "./Link";

export type NavTab = { href: string; label: string };

const same = (a: string, b: string) => decodeURIComponent(a) === decodeURIComponent(b);

/** Tabs that are links to pages, so each has its own address. */
export function NavTabs({ label, items }: { label: string; items: NavTab[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="flex overflow-x-auto border-b border-border-divider">
      {items.map((item) => {
        const current = same(item.href, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            variant="button"
            aria-current={current ? "page" : undefined}
            className={cn(
              "inline-flex min-h-12 shrink-0 items-center border-b-2 px-4",
              current ? "border-primary-600 font-semibold text-primary-600" : "border-transparent",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
