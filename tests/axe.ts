import { configureAxe } from "vitest-axe";

// jsdom has no layout or canvas, so colour contrast is checked in Playwright (axe) instead.
export const axe = configureAxe({ rules: { "color-contrast": { enabled: false } } });
