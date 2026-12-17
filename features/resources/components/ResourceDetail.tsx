"use client";

import { Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { formatBytes } from "@/components/ui/FileDropzone";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { RelativeTime } from "@/components/ui/RelativeTime";
import { useToast } from "@/components/ui/Toast";
import { useCommunityByCode } from "@/features/communities/api";
import { userMessage } from "@/lib/api/errors";
import type { CommunitySummary, CurrentUser, Resource } from "@/lib/api/types";
import { useCurrentUser } from "@/lib/auth/useCurrentUser";
import { goTo } from "@/lib/navigate";
import { routes } from "@/lib/routes";

import { fetchResourceUrl, useDeleteResource, useResource } from "../api";
import { resourceKinds } from "../kinds";
import { EditResourceForm } from "./EditResourceForm";
import { FileUpload } from "./FileUpload";
import { ResourcePreview } from "./ResourcePreview";

function Detail({
  community,
  resource,
  user,
}: {
  community: CommunitySummary;
  resource: Resource;
  user: CurrentUser;
}) {
  const router = useRouter();
  const toast = useToast();
  const remove = useDeleteResource(community.id, resource.id);
  const [editing, setEditing] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const own = resource.author.id === user.id;
  const kind = resource.file ? resourceKinds[resource.file.fileType] : null;
  const unfinished = resource.status === "awaiting_file";
  const canFinish = own && community.isMember && community.status === "active";

  async function download() {
    setDownloading(true);
    try {
      // A fresh link each time: they expire after a few minutes.
      const { url } = await fetchResourceUrl(resource.id, "download");
      goTo(url);
    } catch (error) {
      toast({ title: "Could not download", description: userMessage(error), tone: "danger" });
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <Breadcrumbs
        items={[
          { label: community.code, href: routes.community(community.code) },
          { label: "Resources", href: routes.resources(community.code) },
          { label: resource.title },
        ]}
      />
      {editing ? (
        <EditResourceForm resource={resource} onDone={() => setEditing(false)} />
      ) : (
        <>
          <h1 className="text-h1">{resource.title}</h1>
          <p className="flex flex-wrap gap-x-2 text-body-sm text-content-secondary">
            {resource.file && (
              <span>
                {kind?.label}, {formatBytes(resource.file.sizeBytes)}
              </span>
            )}
            <span aria-hidden="true">·</span>
            <span>Shared by {resource.author.name}</span>
            <span aria-hidden="true">·</span>
            <RelativeTime date={resource.createdAt} />
            {resource.isEdited && <span>· Edited</span>}
          </p>
          {resource.description && (
            <p className="whitespace-pre-line text-body">{resource.description}</p>
          )}
          {unfinished && (
            <InlineAlert tone="warning" title="This upload was not finished">
              {canFinish
                ? "Your details are saved. Choose the file to publish it."
                : "There is no file, and one cannot be added now."}
            </InlineAlert>
          )}
          {unfinished && canFinish && (
            <FileUpload communityId={community.id} resourceId={resource.id} />
          )}
          <div className="flex flex-wrap gap-3">
            {resource.file && (
              <Button onClick={download} loading={downloading}>
                <Download aria-hidden="true" className="size-4" />
                Download<span className="sr-only">, {resource.file.originalName}</span>
              </Button>
            )}
            {own && (
              <Button variant="secondary" onClick={() => setEditing(true)}>
                Edit details
              </Button>
            )}
            {own && (
              <ConfirmDialog
                trigger={<Button variant="secondary">Delete</Button>}
                title="Delete this resource?"
                description="The file will no longer be available. This cannot be undone."
                confirmLabel="Delete"
                onConfirm={async () => {
                  await remove.mutateAsync();
                  toast({ title: "Resource deleted", tone: "success" });
                  router.replace(routes.resources(community.code));
                }}
              />
            )}
          </div>
          <ResourcePreview resource={resource} />
        </>
      )}
    </div>
  );
}

export function ResourceDetail({ code, id }: { code: string; id: string }) {
  const community = useCommunityByCode(code);
  const resource = useResource(id);
  const user = useCurrentUser();
  return (
    <QueryBoundary query={community} loadingLabel="Loading resource" loadingRows={3}>
      {(course) => (
        <QueryBoundary query={resource} loadingLabel="Loading resource" loadingRows={3}>
          {(item) => (
            <QueryBoundary query={user} loadingLabel="Loading resource" loadingRows={3}>
              {(me) => (me ? <Detail community={course} resource={item} user={me} /> : null)}
            </QueryBoundary>
          )}
        </QueryBoundary>
      )}
    </QueryBoundary>
  );
}
