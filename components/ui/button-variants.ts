// Kept apart from Button.tsx so server components can style a link as a button.
import { cva, type VariantProps } from "class-variance-authority";

import { focusRing } from "./styles";

export const buttonVariants = cva(
  [
    "inline-flex min-h-touch min-w-touch items-center justify-center gap-2 rounded-md border font-medium transition-colors",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-progress",
    focusRing,
  ],
  {
    variants: {
      variant: {
        primary:
          "border-primary bg-primary text-primary-foreground shadow-sm hover:bg-primary-700 active:brightness-90",
        secondary:
          "border-input bg-secondary text-secondary-foreground shadow-sm hover:bg-accent active:bg-overlay-pressed",
        ghost:
          "border-transparent text-primary-600 hover:bg-overlay-hover active:bg-overlay-pressed",
        danger:
          "border-danger bg-danger text-content-on-primary hover:brightness-90 active:brightness-75",
      },
      size: {
        sm: "px-3 text-body-sm",
        md: "px-4 text-body-sm",
        lg: "min-h-12 px-6 text-body",
      },
      fullWidth: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
