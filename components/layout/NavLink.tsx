import type { LucideIcon } from "lucide-react";
import NextLink from "next/link";

import { cn } from "@/lib/cn";

import { focusRing } from "../ui/styles";

export type NavLinkProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  current?: boolean;
  /** `rail` stacks icon over label below 1440 px; `tab` always stacks. */
  layout?: "rail" | "row" | "tab";
  onClick?: () => void;
};

/** The current item has a tint, a bar and bold text, so colour is not the only cue. */
export const navItemClasses = (current: boolean, layout: "rail" | "row" | "tab") =>
  cn(
    "flex min-h-12 w-full items-center gap-3 rounded-control border-l-4 border-transparent px-3 text-body-sm hover:bg-overlay-hover",
    layout === "rail" &&
      "flex-col justify-center gap-1 px-1 py-1 text-center text-caption lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-left lg:text-body-sm",
    layout === "tab" &&
      "flex-col justify-center gap-1 rounded-none border-l-0 border-t-4 px-1 text-caption",
    current && "border-primary-600 bg-tint-primary font-semibold text-primary-600",
    focusRing,
  );

export function NavLink({
  href,
  label,
  icon: Icon,
  current = false,
  layout = "row",
  onClick,
}: NavLinkProps) {
  return (
    <NextLink
      href={href}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
      className={navItemClasses(current, layout)}
    >
      <Icon aria-hidden="true" className="size-6 shrink-0" />
      <span>{label}</span>
    </NextLink>
  );
}
