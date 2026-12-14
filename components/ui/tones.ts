import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert } from "lucide-react";

export type Tone = "info" | "success" | "warning" | "danger";

/** One icon, colour and word per tone, so meaning never depends on colour alone. */
export const tones: Record<
  Tone,
  { icon: LucideIcon; label: string; text: string; border: string; tint: string }
> = {
  info: {
    icon: Info,
    label: "Information",
    text: "text-primary-600",
    border: "border-primary-600",
    tint: "bg-tint-primary",
  },
  success: {
    icon: CircleCheck,
    label: "Success",
    text: "text-success",
    border: "border-success",
    tint: "bg-tint-success",
  },
  warning: {
    icon: TriangleAlert,
    label: "Warning",
    text: "text-warning",
    border: "border-warning",
    tint: "bg-tint-warning",
  },
  danger: {
    icon: CircleAlert,
    label: "Error",
    text: "text-danger",
    border: "border-danger",
    tint: "bg-tint-danger",
  },
};
