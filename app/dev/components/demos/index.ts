import type { ComponentType } from "react";

import { ButtonsDemo } from "./Buttons";
import { FeedbackDemo } from "./Feedback";
import { FormsDemo } from "./Forms";
import { FoundationsDemo } from "./Foundations";

export type DemoEntry = { id: string; title: string; Demo: ComponentType };

export const demos: DemoEntry[] = [
  { id: "foundations", title: "Foundations", Demo: FoundationsDemo },
  { id: "buttons", title: "Buttons and links", Demo: ButtonsDemo },
  { id: "forms", title: "Form fields", Demo: FormsDemo },
  { id: "feedback", title: "Feedback", Demo: FeedbackDemo },
];
