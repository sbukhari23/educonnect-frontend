"use client";

import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { Link } from "@/components/ui/Link";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Resource, ResourceFileType } from "@/lib/api/types";

import { useResourceUrl } from "../api";

const previewable: ResourceFileType[] = ["pdf", "png", "jpeg", "mp4"];

export const canPreview = (resource: Resource) =>
  resource.status === "published" &&
  resource.file !== null &&
  previewable.includes(resource.file.fileType);

/** PDF, images and MP4 show here; other types are downloaded. */
export function ResourcePreview({ resource }: { resource: Resource }) {
  const query = useResourceUrl(resource.id, canPreview(resource));
  if (!resource.file || !canPreview(resource)) return null;

  if (query.isError) {
    return (
      <div className="flex flex-col items-start gap-3">
        <InlineAlert tone="warning">
          The preview could not be loaded. You can still download the file.
        </InlineAlert>
        <Button variant="secondary" onClick={() => void query.refetch()}>
          Try the preview again
        </Button>
      </div>
    );
  }
  if (!query.data) {
    return (
      <div role="status">
        <span className="sr-only">Loading preview</span>
        <Skeleton className="h-12" />
      </div>
    );
  }

  const { url } = query.data;
  const label = `Preview of ${resource.title}`;
  switch (resource.file.fileType) {
    case "pdf":
      return (
        <div className="flex flex-col gap-1">
          {/* Many phone browsers cannot draw a PDF inside a page. */}
          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            variant="standalone"
            className="self-start"
          >
            Open the PDF in a new tab
          </Link>
          <iframe
            title={label}
            src={url}
            className="h-screen w-full rounded-control border border-border-divider"
          />
        </div>
      );
    case "png":
    case "jpeg":
      return (
        // The resource title is the only description there is until uploads carry alt text.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt={resource.title}
          className="max-h-screen max-w-full rounded-control border border-border-divider"
        />
      );
    default:
      return (
        <div className="flex flex-col gap-1">
          <video controls src={url} aria-label={label} className="w-full rounded-control">
            <track kind="captions" />
          </video>
          <p className="text-caption text-content-secondary">
            Captions are not available for uploaded videos.
          </p>
        </div>
      );
  }
}
