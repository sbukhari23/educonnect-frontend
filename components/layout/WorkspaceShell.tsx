"use client";

import { Search } from "lucide-react";
import Form from "next/form";
import type { ReactNode } from "react";

import { SEARCH_QUERY_MAX_LENGTH } from "@/lib/limits";
import { routes } from "@/lib/routes";

import { controlClasses } from "../ui/Field";
import { IconButton } from "../ui/IconButton";
import { focusRing } from "../ui/styles";
import { ToastProvider } from "../ui/Toast";
import { AccountMenu, type ShellUser } from "./AccountMenu";
import { BottomTabs } from "./BottomTabs";
import { Logo } from "./Logo";
import { type Course, MainNav } from "./MainNav";
import { SkipLink } from "./SkipLink";
import { useLogOut } from "./useLogOut";

type ShellProps = { user: ShellUser; courses?: Course[]; children: ReactNode };

function Shell({ user, courses = [], children }: ShellProps) {
  const logOut = useLogOut();
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header className="border-b border-border-divider bg-surface">
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <Logo href={routes.home} />
          <Form action={routes.search} role="search" className="hidden w-full max-w-md md:flex">
            <input
              type="search"
              name="q"
              aria-label="Search EduConnect"
              placeholder="Search EduConnect"
              maxLength={SEARCH_QUERY_MAX_LENGTH}
              required
              className={`${controlClasses} ${focusRing}`}
            />
            <IconButton type="submit" label="Search" icon={Search} />
          </Form>
          <AccountMenu user={user} onLogOut={logOut} />
        </div>
      </header>
      <div className="flex flex-1">
        <nav
          aria-label="Main"
          className="hidden w-rail shrink-0 border-r border-border-divider bg-surface p-2 md:block lg:w-sidebar"
        >
          <MainNav role={user.role} courses={courses} layout="rail" />
        </nav>
        <main id="main" tabIndex={-1} className="min-w-0 flex-1 p-4 pb-16 md:p-8">
          <div className="mx-auto max-w-7xl pb-6 md:pb-0">{children}</div>
        </main>
      </div>
      <BottomTabs role={user.role} courses={courses} onLogOut={logOut} />
    </div>
  );
}

export function WorkspaceShell(props: ShellProps) {
  return (
    <ToastProvider>
      <Shell {...props} />
    </ToastProvider>
  );
}
