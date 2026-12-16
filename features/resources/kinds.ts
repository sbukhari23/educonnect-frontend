import { File, FileImage, FileText, type LucideIcon, Presentation, Video } from "lucide-react";

import type { ResourceFileType } from "@/lib/api/types";

export const resourceKinds: Record<ResourceFileType, { label: string; icon: LucideIcon }> = {
  pdf: { label: "PDF", icon: FileText },
  docx: { label: "Word document", icon: FileText },
  pptx: { label: "Slides", icon: Presentation },
  txt: { label: "Text file", icon: File },
  png: { label: "PNG image", icon: FileImage },
  jpeg: { label: "JPEG image", icon: FileImage },
  mp4: { label: "Video", icon: Video },
};

export const kindOptions = (Object.keys(resourceKinds) as ResourceFileType[]).map((value) => ({
  value,
  label: resourceKinds[value].label,
}));
