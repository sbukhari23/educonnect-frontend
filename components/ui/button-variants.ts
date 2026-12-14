// Kept apart from Button.tsx so server components can style a link as a button.
import { cva, type VariantProps } from "class-variance-authority";

import { focusRing } from "./styles";

export const buttonVariants = cva(
  [
    "inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-control border font-semibold",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-progress",
    focusRing,
  ],
  {
    variants: {
      variant: {
        primary:
          "border-primary-600 bg-primary-600 text-content-on-primary hover:bg-primary-700 active:brightness-90",
        secondary:
          "border-border-control bg-surface text-content-primary hover:bg-overlay-hover active:bg-overlay-pressed",
        ghost:
          "border-transparent text-primary-600 hover:bg-overlay-hover active:bg-overlay-pressed",
        danger:
          "border-danger bg-danger text-content-on-primary hover:brightness-90 active:brightness-75",
      },
      size: {
        sm: "px-3 text-body-sm",
        md: "px-4 text-body",
        lg: "px-6 py-3 text-h3",
      },
      fullWidth: { true: "w-full" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
