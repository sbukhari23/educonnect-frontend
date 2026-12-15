"use client";

import { usePathname } from "next/navigation";

import { routes } from "@/lib/routes";

import { buttonVariants } from "../ui/button-variants";
import { Link } from "../ui/Link";

/** The header leaves out the link to the page you are on. */
export function AccountLinks() {
  const pathname = usePathname();
  const onFormPage = [routes.login, routes.register, routes.suspended].some((p) => p === pathname);
  return (
    <nav aria-label="Account" className="flex gap-2">
      {pathname !== routes.login && (
        <Link href={routes.login} variant="button" className={buttonVariants({ variant: "ghost" })}>
          Log in
        </Link>
      )}
      {pathname !== routes.register && pathname !== routes.suspended && (
        <Link
          href={routes.register}
          variant="button"
          className={buttonVariants({ variant: onFormPage ? "ghost" : "primary" })}
        >
          Register
        </Link>
      )}
    </nav>
  );
}
