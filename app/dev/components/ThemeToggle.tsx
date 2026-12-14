"use client";

import { useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  function toggle() {
    document.documentElement.classList.toggle("dark", !dark);
    setDark(!dark);
  }

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={toggle}
      className="min-h-12 rounded-control border border-border-control bg-surface px-4 text-body hover:bg-overlay-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
    >
      Dark theme
    </button>
  );
}
