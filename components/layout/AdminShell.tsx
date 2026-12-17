"use client";

import { ArrowLeft, LibraryBig } from "lucide-react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { routes } from "@/lib/routes";

import { Link } from "../ui/Link";
import { ToastProvider } from "../ui/Toast";
import { AccountMenu, type ShellUser } from "./AccountMenu";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { SkipLink } from "./SkipLink";
import { useLogOut } from "./useLogOut";

// Post-MVP admin areas are added here with their routes.
const adminItems = [{ label: "Communities", href: routes.adminCommunities, icon: LibraryBig }];

type ShellProps = { user: ShellUser; children: ReactNode };

function Shell({ user, children }: ShellProps) {
  const pathname = usePathname();
  const logOut = useLogOut();
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header className="border-b-4 border-primary-600 bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 px-4 py-2">
          <div className="flex items-center gap-2">
            <Logo href={routes.adminCommunities} />
            <span className="rounded-full border border-primary-600 px-3 py-1 text-caption font-semibold text-primary-600">
              <span className="sm:hidden">Admin</span>
              <span className="sm:inline hidden">Administrator</span>
            </span>
          </div>
          <div className="sm:gap-4 flex items-center gap-2">
            <Link
              href={routes.home}
              variant="standalone"
              className="text-body-sm"
              aria-label="Back to workspace"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              <span className="sm:normal-case capitalize">
                <span className="sm:inline hidden">Back to </span>
                workspace
              </span>
            </Link>
            <AccountMenu user={user} onLogOut={logOut} />
          </div>
        </div>
      </header>
      <div className="flex flex-1 flex-col md:flex-row">
        <nav
          aria-label="Administration"
          className="border-b border-border-divider bg-surface p-2 md:w-sidebar md:shrink-0 md:border-b-0 md:border-r"
        >
          <ul className="flex flex-wrap gap-1 md:flex-col">
            {adminItems.map((item) => (
              <li key={item.href}>
                <NavLink {...item} current={pathname.startsWith(item.href)} />
              </li>
            ))}
          </ul>
        </nav>
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 p-4 md:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function AdminShell(props: ShellProps) {
  return (
    <ToastProvider>
      <Shell {...props} />
    </ToastProvider>
  );
}
