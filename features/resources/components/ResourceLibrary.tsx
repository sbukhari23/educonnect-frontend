"use client";

import { FolderOpen } from "lucide-react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatBytes } from "@/components/ui/FileDropzone";
import { Link } from "@/components/ui/Link";
import { Pagination } from "@/components/ui/Pagination";
import { RelativeTime } from "@/components/ui/RelativeTime";
import { Select } from "@/components/ui/Select";
import { useCommunityContext } from "@/features/communities/components/CommunityShell";
import type { Resource, ResourceFileType } from "@/lib/api/types";
import { routes } from "@/lib/routes";
import { useQueryParams } from "@/lib/useQueryParams";

import { useResources } from "../api";
import { kindOptions, resourceKinds } from "../kinds";

const PAGE_SIZE = 20;

function ResourceItem({ resource, code }: { resource: Resource; code: string }) {
  const kind = resource.file ? resourceKinds[resource.file.fileType] : null;
  const Icon = kind?.icon;
  return (
    <Card as="li" className="flex gap-4">
      {Icon && <Icon aria-hidden="true" className="mt-1 size-6 shrink-0 text-content-secondary" />}
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-h3">
          <Link href={routes.resource(code, resource.id)}>{resource.title}</Link>
        </h2>
        {resource.description && (
          <p className="line-clamp-2 text-body-sm text-content-secondary">{resource.description}</p>
        )}
        <p className="flex flex-wrap gap-x-2 text-body-sm text-content-secondary">
          {resource.file && (
            <span>
              {kind?.label}, {formatBytes(resource.file.sizeBytes)}
            </span>
          )}
          <span aria-hidden="true">·</span>
          <span>{resource.author.name}</span>
          <span aria-hidden="true">·</span>
          <RelativeTime date={resource.createdAt} />
        </p>
      </div>
    </Card>
  );
}

export function ResourceLibrary() {
  const community = useCommunityContext();
  const { params, update } = useQueryParams();
  const kind = (params.get("type") ?? "") as ResourceFileType | "";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const query = useResources(community.id, { type: kind || undefined, page, limit: PAGE_SIZE });
  const canUpload = community.isMember && community.status === "active";
  const upload = (
    <Link href={routes.upload(community.code)} variant="button" className={buttonVariants()}>
      Upload a resource
    </Link>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <Select
          label="File type"
          value={kind}
          placeholder="All types"
          options={kindOptions}
          onChange={(event) => update({ type: event.target.value, page: undefined })}
        />
        {canUpload && <div>{upload}</div>}
      </div>
      <QueryBoundary
        query={query}
        loadingLabel="Loading resources"
        loadingRows={4}
        empty={
          <EmptyState
            icon={FolderOpen}
            title={kind ? "No resources of this type" : "No resources yet"}
            description={
              kind
                ? "Choose another file type to see more."
                : canUpload
                  ? "Share notes or past papers with the course."
                  : "Study material appears here once members share it."
            }
            action={canUpload && !kind ? upload : undefined}
          />
        }
      >
        {({ items, meta }) => (
          <>
            <p role="status" className="text-body-sm text-content-secondary">
              {meta.total} {meta.total === 1 ? "resource" : "resources"}
            </p>
            <ul className="flex flex-col gap-3">
              {items.map((resource) => (
                <ResourceItem key={resource.id} resource={resource} code={community.code} />
              ))}
            </ul>
            <Pagination
              page={meta.page}
              pageCount={Math.ceil(meta.total / meta.limit)}
              onPageChange={(next) => update({ page: next })}
              label="Resource pages"
            />
          </>
        )}
      </QueryBoundary>
    </div>
  );
}
