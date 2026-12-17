// EduConnect Tailwind theme. Values come from tokens.css (import it in globals.css). Tailwind v3 syntax.
import type { Config } from "tailwindcss";

const v = (n: string) => `var(--${n})`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"],
  theme: {
    // Only the 4-px scale is allowed; no raw spacing values.
    spacing: {
      0: "0",
      1: v("space-4"),
      2: v("space-8"),
      3: v("space-12"),
      4: v("space-16"),
      6: v("space-24"),
      8: v("space-32"),
      12: v("space-48"),
      16: v("space-64"),
    },
    borderRadius: {
      none: "0",
      input: v("radius-input"),
      control: v("radius-control"),
      sheet: v("radius-sheet"),
      sm: v("radius-input"),
      md: v("radius-control"),
      lg: v("radius-control"),
      full: v("radius-full"),
    },
    fontFamily: { sans: [v("font-sans")], mono: [v("font-mono")] },
    fontSize: {
      // Landing headline on wide screens only.
      hero: ["48px", { lineHeight: "56px", fontWeight: "600" }],
      display: ["32px", { lineHeight: "40px", fontWeight: "600" }],
      h1: ["24px", { lineHeight: "32px", fontWeight: "600" }],
      h2: ["20px", { lineHeight: "28px", fontWeight: "600" }],
      h3: ["16px", { lineHeight: "24px", fontWeight: "600" }],
      body: ["16px", { lineHeight: "24px" }],
      "body-sm": ["14px", { lineHeight: "20px" }],
      caption: ["12px", { lineHeight: "16px" }],
      code: ["14px", { lineHeight: "20px" }],
    },
    screens: { md: "768px", lg: "1440px" }, // mobile 360 is the base
    colors: {
      transparent: "transparent",
      primary: {
        DEFAULT: v("primary-600"),
        foreground: v("text-on-primary"),
        600: v("primary-600"),
        700: v("primary-700"),
      },
      // shadcn/ui semantic names, mapped to the EduConnect tokens (components.json).
      background: v("bg-canvas"),
      foreground: v("text-primary"),
      card: { DEFAULT: v("bg-surface"), foreground: v("text-primary") },
      popover: { DEFAULT: v("bg-surface"), foreground: v("text-primary") },
      secondary: { DEFAULT: v("bg-surface"), foreground: v("text-primary") },
      muted: { DEFAULT: v("overlay-hover"), foreground: v("text-secondary") },
      accent: { DEFAULT: v("overlay-hover"), foreground: v("text-primary") },
      destructive: { DEFAULT: v("danger-700"), foreground: v("text-on-primary") },
      input: v("border-control"),
      ring: v("primary-600"),
      content: {
        primary: v("text-primary"),
        secondary: v("text-secondary"),
        "on-primary": v("text-on-primary"),
      },
      border: {
        DEFAULT: v("border-divider"),
        control: v("border-control"),
        divider: v("border-divider"),
      },
      success: v("success-700"),
      warning: v("warning-700"),
      danger: v("danger-700"),
      ai: v("ai-700"),
      verified: v("verified-700"),
      canvas: v("bg-canvas"),
      surface: v("bg-surface"),
      overlay: {
        hover: v("overlay-hover"),
        pressed: v("overlay-pressed"),
        strong: v("overlay-strong"),
        scrim: v("overlay-scrim"),
      },
      tint: {
        primary: v("tint-primary"),
        success: v("tint-success"),
        warning: v("tint-warning"),
        danger: v("tint-danger"),
      },
    },
    extend: {
      width: { rail: "80px", sidebar: "256px" },
      // The smallest target size allowed.
      minHeight: { touch: "44px" },
      minWidth: { touch: "44px" },
    },
  },
  plugins: [],
};
export default config;
