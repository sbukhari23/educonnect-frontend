"use client";

import { type DialogProps, OverlayShell } from "./Dialog";

const sides = {
  bottom: "inset-x-0 bottom-0 max-h-screen rounded-t-sheet border-t",
  right: "inset-y-0 right-0 w-full max-w-sm border-l",
  left: "inset-y-0 left-0 w-full max-w-sm border-r",
} as const;

/** Panel from an edge of the screen, for filters, drawers and mobile forms. */
export function Sheet({ side = "bottom", ...props }: DialogProps & { side?: keyof typeof sides }) {
  return (
    <OverlayShell
      {...props}
      contentClasses={`fixed z-50 flex flex-col gap-4 overflow-y-auto border-border-divider bg-surface p-4 shadow-xl ${sides[side]}`}
    />
  );
}
