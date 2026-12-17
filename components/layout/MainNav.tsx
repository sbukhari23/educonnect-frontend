"use client";

import { BookOpen, ChevronDown, Compass } from "lucide-react";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";

import type { UserRole } from "@/lib/api/types";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

import { Link } from "../ui/Link";
import { focusRing } from "../ui/styles";
import { homeItem, visibleItems } from "./navigation";
import { NavLink } from "./NavLink";

export type Course = { code: string; name: string };

export type MainNavProps = {
  role: UserRole;
  courses: Course[];
  layout: "rail" | "row";
  /** Called when a link is followed, so a sheet can close. */
  onNavigate?: () => void;
};

/** The sidebar list, also used inside the mobile menu. */
export function MainNav({ role, courses, layout, onNavigate }: MainNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);
  const listId = useId();
  const inCourse = pathname.startsWith(`${routes.communities}/`);
  const within = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <ul className="flex flex-col gap-1">
      <li>
        <NavLink
          {...homeItem}
          layout={layout}
          current={within(homeItem.href)}
          onClick={onNavigate}
        />
      </li>
      <li>
        <div className={cn("flex items-center", layout === "rail" && "flex-col lg:flex-row")}>
          <NavLink
            href={routes.myCourses}
            label="My courses"
            icon={BookOpen}
            layout={layout}
            current={inCourse || within(routes.myCourses)}
            onClick={onNavigate}
          />
          <button
            type="button"
            aria-label="Show course list"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen(!open)}
            className={cn(
              "flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-control hover:bg-overlay-hover",
              focusRing,
            )}
          >
            <ChevronDown aria-hidden="true" className={cn("size-4", !open && "-rotate-90")} />
          </button>
        </div>
        <ul id={listId} hidden={!open}>
          {courses.length === 0 && (
            <li className="px-3 py-2 text-caption text-content-secondary">No courses yet</li>
          )}
          {courses.map((course) => {
            const href = routes.community(course.code);
            return (
              <li key={course.code}>
                <Link
                  href={href}
                  variant="standalone"
                  onClick={onNavigate}
                  aria-current={within(href) ? "page" : undefined}
                  title={course.name}
                  className={cn(
                    "w-full px-3 text-body-sm text-content-primary no-underline hover:bg-overlay-hover",
                    within(href) && "font-semibold text-primary-600",
                    // The 80 px rail has no room for side padding; a long code wraps at its hyphen.
                    layout === "rail" &&
                      "justify-center px-0 text-center text-caption lg:justify-start lg:pl-8 lg:pr-3 lg:text-left lg:text-body-sm",
                  )}
                >
                  <span
                    className={cn("lg:whitespace-nowrap", layout === "row" && "whitespace-nowrap")}
                  >
                    {course.code}
                  </span>
                  <span className={cn("truncate", layout === "rail" && "hidden lg:inline")}>
                    {course.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </li>
      <li>
        <NavLink
          href={routes.communities}
          label="Browse courses"
          icon={Compass}
          layout={layout}
          current={pathname === routes.communities}
          onClick={onNavigate}
        />
      </li>
      {visibleItems(role).map((item) => (
        <li key={item.href}>
          <NavLink {...item} layout={layout} current={within(item.href)} onClick={onNavigate} />
        </li>
      ))}
    </ul>
  );
}
