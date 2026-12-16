import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach, expect } from "vitest";
import * as axeMatchers from "vitest-axe/matchers";

expect.extend(axeMatchers);

afterEach(() => cleanup());

// jsdom has no layout. The rich text editor asks for positions when it scrolls the cursor into view.
if (typeof window !== "undefined") {
  const rect = () => new DOMRect(0, 0, 0, 0);
  const rects = () => Object.assign([rect()], { item: rect }) as unknown as DOMRectList;
  for (const proto of [Range.prototype, Element.prototype, Text.prototype] as object[]) {
    Object.assign(proto, { getClientRects: rects, getBoundingClientRect: rect });
  }
  document.elementFromPoint = () => null;
}
