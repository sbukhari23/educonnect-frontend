"use client";

import { createContext, type ReactNode, useContext } from "react";

import { QueryBoundary } from "@/components/layout/QueryBoundary";
import { Banner } from "@/components/ui/Banner";
import { buttonVariants } from "@/components/ui/button-variants";
import { Link } from "@/components/ui/Link";
import { NavTabs } from "@/components/ui/NavTabs";
import type { CommunitySummary } from "@/lib/api/types";
import { features } from "@/lib/features";
import { routes } from "@/lib/routes";

import { useCommunityByCode } from "../api";
import { JoinButton, LeaveButton } from "./MembershipButtons";

const CommunityContext = createContext<CommunitySummary | null>(null);

export function useCommunityContext() {
  const community = useContext(CommunityContext);
  if (!community) throw new Error("Used outside a community page");
  return community;
}

/** Header and tabs shared by the Questions and Resources pages. */
export function CommunityShell({ code, children }: { code: string; children: ReactNode }) {
  const query = useCommunityByCode(code);
  return (
    <QueryBoundary query={query} loadingLabel="Loading course" loadingRows={2}>
      {(community) => (
        <CommunityContext.Provider value={community}>
          <div className="flex flex-col gap-4">
            <header className="flex flex-col gap-3">
              <p className="text-caption font-semibold text-content-secondary">{community.code}</p>
              <h1 className="text-h1">{community.name}</h1>
              {community.description && <p className="text-body">{community.description}</p>}
              <p className="text-body-sm text-content-secondary">
                {community.memberCount} {community.memberCount === 1 ? "member" : "members"}
              </p>
              {community.status === "archived" ? (
                <Banner tone="info">This course is archived. You can read it but not post.</Banner>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  {community.isMember ? (
                    <>
                      <Link
                        href={routes.ask(community.code)}
                        variant="button"
                        className={buttonVariants()}
                      >
                        Ask a question
                      </Link>
                      <LeaveButton community={community} />
                    </>
                  ) : (
                    <>
                      <JoinButton community={community} />
                      <p className="text-body-sm text-content-secondary">
                        Join to ask questions and share material.
                      </p>
                    </>
                  )}
                </div>
              )}
            </header>
            <NavTabs
              label="Course sections"
              items={[
                { href: routes.community(community.code), label: "Questions" },
                ...(features.resources
                  ? [{ href: routes.resources(community.code), label: "Resources" }]
                  : []),
              ]}
            />
            {children}
          </div>
        </CommunityContext.Provider>
      )}
    </QueryBoundary>
  );
}
