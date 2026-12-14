import { cn } from "@/lib/cn";

import { Link } from "../ui/Link";

export function Logo({ href, className }: { href: string; className?: string }) {
  return (
    <Link
      href={href}
      variant="standalone"
      className={cn("text-h3 text-content-primary no-underline", className)}
    >
      EduConnect
    </Link>
  );
}
