import type { ComponentType } from "react";

import { FoundationsDemo } from "./Foundations";

export type DemoEntry = { id: string; title: string; Demo: ComponentType };

export const demos: DemoEntry[] = [
  { id: "foundations", title: "Foundations", Demo: FoundationsDemo },
];
