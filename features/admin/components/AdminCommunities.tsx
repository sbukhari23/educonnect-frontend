"use client";

import { Archive, CircleCheck, Plus, SearchX } from "lucide-react";
import { useEffect, useState } from "react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Dialog } from "@/components/ui/Dialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { Select } from "@/components/ui/Select";
import { TextField } from "@/components/ui/TextField";
import { useToast } from "@/components/ui/Toast";
import {
  useAdminCommunities,
  useArchiveCommunity,
  useUnarchiveCommunity,
} from "@/features/communities/api";
import type { CommunityStatus, CommunitySummary } from "@/lib/api/types";
import { features } from "@/lib/features";
import { SEARCH_QUERY_MAX_LENGTH } from "@/lib/limits";
import { useQueryParams } from "@/lib/useQueryParams";

import { CommunityForm } from "./CommunityForm";

const PAGE_SIZE = 20;
const statusOptions = [
  { value: "all", label: "All courses" },
  { value: "active", label: "Active" },
  { value: "archived", label: "Archived" },
];

function StatusLabel({ status }: { status: CommunityStatus }) {
  const active = status === "active";
  const Icon = active ? CircleCheck : Archive;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 text-caption ${
        active ? "border-success text-success" : "border-content-secondary text-content-secondary"
      }`}
    >
      <Icon aria-hidden="true" className="size-3" />
      {active ? "Active" : "Archived"}
    </span>
  );
}

function Row({ community, onEdit }: { community: CommunitySummary; onEdit: () => void }) {
  const archive = useArchiveCommunity();
  const unarchive = useUnarchiveCommunity();
  const toast = useToast();
  return (
    <Card as="li" className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-h3">
          {community.code} · {community.name}
        </h2>
        {community.description && (
          <p className="line-clamp-2 text-body-sm text-content-secondary">
            {community.description}
          </p>
        )}
        <p className="flex flex-wrap items-center gap-3 text-body-sm text-content-secondary">
          <StatusLabel status={community.status} />
          {community.memberCount} {community.memberCount === 1 ? "member" : "members"}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" aria-label={`Edit ${community.code}`} onClick={onEdit}>
          Edit
        </Button>
        {community.status === "archived" && features.unarchive && (
          <ConfirmDialog
            trigger={
              <Button variant="secondary" aria-label={`Unarchive ${community.code}`}>
                Unarchive
              </Button>
            }
            title={`Unarchive ${community.code}?`}
            description="It returns to Browse courses and members can post again."
            confirmLabel="Unarchive"
            onConfirm={async () => {
              await unarchive.mutateAsync(community.id);
              toast({ title: `Unarchived ${community.code}`, tone: "success" });
            }}
          />
        )}
        {community.status === "active" && (
          <ConfirmDialog
            trigger={
              <Button variant="secondary" aria-label={`Archive ${community.code}`}>
                Archive
              </Button>
            }
            title={`Archive ${community.code}?`}
            description="It disappears from Browse courses and no one can join it. Existing posts are kept."
            confirmLabel="Archive"
            onConfirm={async () => {
              await archive.mutateAsync(community.id);
              toast({ title: `Archived ${community.code}`, tone: "success" });
            }}
          />
        )}
      </div>
    </Card>
  );
}

export function AdminCommunities() {
  const { params, update } = useQueryParams();
  const search = params.get("q") ?? "";
  const status = params.get("status") ?? "all";
  const page = Math.max(1, Number(params.get("page")) || 1);
  const [text, setText] = useState(search);
  // undefined: closed, null: creating, otherwise the course being edited.
  const [editing, setEditing] = useState<CommunitySummary | null | undefined>();
  const toast = useToast();
  const query = useAdminCommunities({
    search: search || undefined,
    status: status as CommunityStatus | "all",
    page,
    limit: PAGE_SIZE,
  });

  useEffect(() => {
    if (text === search) return;
    const timer = setTimeout(() => update({ q: text.trim() || undefined, page: undefined }), 300);
    return () => clearTimeout(timer);
  }, [text, search, update]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-h1">Courses</h1>
        <Button onClick={() => setEditing(null)}>
          <Plus aria-hidden="true" className="size-4" />
          New course
        </Button>
      </div>
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="md:flex-1">
          <TextField
            label="Search courses"
            hint="Name or code."
            type="search"
            value={text}
            maxLength={SEARCH_QUERY_MAX_LENGTH}
            onChange={(event) => setText(event.target.value)}
          />
        </div>
        <Select
          label="Show"
          value={status}
          options={statusOptions}
          onChange={(event) => update({ status: event.target.value, page: undefined })}
        />
      </div>
      <QueryBoundary
        query={query}
        loadingLabel="Loading courses"
        loadingRows={4}
        empty={
          <EmptyState
            icon={SearchX}
            title={search || status !== "all" ? "No courses match" : "No courses yet"}
            description={
              search || status !== "all"
                ? "Change the search or the filter."
                : "Create the first course so students can join it."
            }
            action={
              search || status !== "all" ? undefined : (
                <Button onClick={() => setEditing(null)}>New course</Button>
              )
            }
          />
        }
      >
        {({ items, meta }) => (
          <>
            <p role="status" className="text-body-sm text-content-secondary">
              {meta.total} {meta.total === 1 ? "course" : "courses"}
            </p>
            <ul className="flex flex-col gap-3">
              {items.map((community) => (
                <Row
                  key={community.id}
                  community={community}
                  onEdit={() => setEditing(community)}
                />
              ))}
            </ul>
            <Pagination
              page={meta.page}
              pageCount={Math.ceil(meta.total / meta.limit)}
              onPageChange={(next) => update({ page: next })}
              label="Course pages"
            />
          </>
        )}
      </QueryBoundary>
      <Dialog
        open={editing !== undefined}
        onOpenChange={(open) => !open && setEditing(undefined)}
        title={editing ? `Edit ${editing.code}` : "New course"}
        description="Students find courses by code and name."
      >
        {editing !== undefined && (
          <CommunityForm
            key={editing?.id ?? "new"}
            community={editing ?? undefined}
            onDone={(saved) => {
              toast({
                title: editing ? `Saved ${saved.code}` : `Created ${saved.code}`,
                tone: "success",
              });
              setEditing(undefined);
            }}
          />
        )}
      </Dialog>
    </div>
  );
}
