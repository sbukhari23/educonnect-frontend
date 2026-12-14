"use client";

import { BookOpen, LogOut, Menu as MenuIcon, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import type { UserRole } from "@/lib/api/types";
import { routes } from "@/lib/routes";

import { Button } from "../ui/Button";
import { Sheet } from "../ui/Sheet";
import { type Course, MainNav } from "./MainNav";
import { homeItem } from "./navigation";
import { navItemClasses, NavLink } from "./NavLink";

export type BottomTabsProps = { role: UserRole; courses: Course[]; onLogOut: () => void };

/** Phone navigation: Home, Courses, Search, Menu. */
export function BottomTabs({ role, courses, onLogOut }: BottomTabsProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const tabs = [
    homeItem,
    { label: "Courses", href: routes.communities, icon: BookOpen },
    { label: "Search", href: routes.search, icon: Search },
  ];

  return (
    <nav
      aria-label="Tabs"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border-divider bg-surface md:hidden"
    >
      <ul className="grid grid-cols-4">
        {tabs.map((tab) => (
          <li key={tab.href}>
            <NavLink
              {...tab}
              layout="tab"
              current={pathname === tab.href || pathname.startsWith(`${tab.href}/`)}
            />
          </li>
        ))}
        <li>
          <Sheet
            title="Menu"
            open={menuOpen}
            onOpenChange={setMenuOpen}
            trigger={
              <button type="button" className={navItemClasses(false, "tab")}>
                <MenuIcon aria-hidden="true" className="size-6" />
                <span>Menu</span>
              </button>
            }
          >
            <MainNav
              role={role}
              courses={courses}
              layout="row"
              onNavigate={() => setMenuOpen(false)}
            />
            <Button variant="secondary" onClick={onLogOut}>
              <LogOut aria-hidden="true" className="size-4" />
              Log out
            </Button>
          </Sheet>
        </li>
      </ul>
    </nav>
  );
}
