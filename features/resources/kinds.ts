import { File, FileImage, FileText, type LucideIcon, Presentation, Video } from "lucide-react";

import type { ResourceKind } from "@/lib/api/types";

export const resourceKinds: Record<ResourceKind, { label: string; icon: LucideIcon }> = {
  pdf: { label: "PDF", icon: FileText },
  document: { label: "Word document", icon: FileText },
  slides: { label: "Slides", icon: Presentation },
  text: { label: "Text file", icon: File },
  image: { label: "Image", icon: FileImage },
  video: { label: "Video", icon: Video },
};

export const kindOptions = (Object.keys(resourceKinds) as ResourceKind[]).map((value) => ({
  value,
  label: resourceKinds[value].label,
}));
