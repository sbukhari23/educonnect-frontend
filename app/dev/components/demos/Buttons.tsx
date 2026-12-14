"use client";

import { Flag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { buttonVariants } from "@/components/ui/button-variants";
import { IconButton } from "@/components/ui/IconButton";
import { Link } from "@/components/ui/Link";

const variants = ["primary", "secondary", "ghost", "danger"] as const;
const sizes = ["sm", "md", "lg"] as const;

export function ButtonsDemo() {
  return (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Button key={size} variant={variant} size={size}>
              {variant} {size}
            </Button>
          ))}
          <Button variant={variant} loading>
            Saving
          </Button>
          <Button variant={variant} disabled>
            Disabled
          </Button>
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <IconButton label="Report" icon={Flag} />
        <IconButton label="Delete" icon={Trash2} variant="secondary" />
        <IconButton label="Deleting" icon={Trash2} variant="secondary" loading />
        <IconButton label="Delete unavailable" icon={Trash2} disabled />
      </div>
      <p>
        Read the <Link href="/">community guidelines</Link> before posting.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Link href="/" variant="standalone">
          Already registered? Log in
        </Link>
        <Link href="/" variant="button" className={buttonVariants({ variant: "secondary" })}>
          Link as button
        </Link>
      </div>
    </div>
  );
}
