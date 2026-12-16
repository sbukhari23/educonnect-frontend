"use client";

import type { ComponentProps } from "react";

import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

import { useMyCommunities } from "../api";

/** The workspace frame, with the sidebar list filled with the user's active courses. */
export function WorkspaceWithCourses(props: ComponentProps<typeof WorkspaceShell>) {
  const query = useMyCommunities({ status: "active", limit: 50 });
  return <WorkspaceShell {...props} courses={query.data?.items ?? []} />;
}
