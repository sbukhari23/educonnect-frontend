"use client";

import { ArrowLeft } from "lucide-react";
import NextLink from "next/link";

import { canGoBack } from "@/lib/history";

import { buttonVariants } from "./button-variants";

/** Returns to the previous page; opened directly, it goes to the parent page given. */
export function BackLink({ href }: { href: string }) {
  return (
    <NextLink
      href={href}
      className={buttonVariants({ variant: "ghost", className: "self-start" })}
      onClick={(event) => {
        // Modified clicks keep their usual meaning (new tab, new window).
        if (event.metaKey || event.ctrlKey || event.shiftKey || !canGoBack()) return;
        event.preventDefault();
        window.history.back();
      }}
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      Back
    </NextLink>
  );
}
