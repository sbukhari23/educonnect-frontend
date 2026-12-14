import type { ComponentType } from "react";

import { ButtonsDemo } from "./Buttons";
import { DisplayDemo } from "./Display";
import { DomainDemo } from "./Domain";
import { FeedbackDemo } from "./Feedback";
import { FormsDemo } from "./Forms";
import { FoundationsDemo } from "./Foundations";
import { OverlaysDemo } from "./Overlays";

export type DemoEntry = { id: string; title: string; Demo: ComponentType };

export const demos: DemoEntry[] = [
  { id: "foundations", title: "Foundations", Demo: FoundationsDemo },
  { id: "buttons", title: "Buttons and links", Demo: ButtonsDemo },
  { id: "forms", title: "Form fields", Demo: FormsDemo },
  { id: "feedback", title: "Feedback", Demo: FeedbackDemo },
  { id: "display", title: "Display", Demo: DisplayDemo },
  { id: "overlays", title: "Overlays and navigation", Demo: OverlaysDemo },
  { id: "domain", title: "Upload, voting and Markdown", Demo: DomainDemo },
];
