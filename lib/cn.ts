import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge must know the custom scales, or it reads "text-body" as a colour and keeps
// "rounded-input" next to "rounded-full".
const merge = extendTailwindMerge({
  extend: {
    theme: { borderRadius: ["input", "control", "sheet"] },
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "body", "body-sm", "caption", "code"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs));
}
