import { http } from "msw/http";

import type { CommunityRecord } from "@/lib/api/types";
import {
  COMMUNITY_CODE_MAX_LENGTH,
  COMMUNITY_CODE_MIN_LENGTH,
  COMMUNITY_CODE_PATTERN,
  COMMUNITY_DESCRIPTION_MAX_LENGTH,
  COMMUNITY_NAME_MAX_LENGTH,
  COMMUNITY_NAME_MIN_LENGTH,
} from "@/lib/limits";

import { communityId, db, nextNumber } from "../data/db";
import {
  api,
  body,
  conflict,
  guard,
  invalid,
  noContent,
  notFound,
  ok,
  paginate,
  text,
} from "../http";

const memberCount = (id: string) =>
  (db.otherMembers[id] ?? 0) + Object.values(db.memberships).filter((m) => m[id]).length;

const summary = (community: CommunityRecord, userId: string) => ({
  ...community,
  memberCount: memberCount(community.id),
  isMember: Boolean(db.memberships[userId]?.[community.id]),
});

const byCode = (a: CommunityRecord, b: CommunityRecord) => a.code.localeCompare(b.code);
const find = (id: unknown) => db.communities.find((c) => c.id === id);

function search(request: Request, list: CommunityRecord[]) {
  const term = new URL(request.url).searchParams.get("search")?.trim().toLowerCase();
  return list
    .filter((c) => !term || `${c.code} ${c.name}`.toLowerCase().includes(term))
    .sort(byCode);
}

function byStatus(request: Request, list: CommunityRecord[]) {
  const status = new URL(request.url).searchParams.get("status") ?? "all";
  return status === "all" ? list : list.filter((c) => c.status === status);
}

/** Checks the fields that are present; `partial` allows some to be missing. */
function readCommunity(input: Record<string, unknown>, partial: boolean, ignoreId?: string) {
  const result: Partial<Pick<CommunityRecord, "code" | "name" | "description">> = {};
  if (!partial || input.code !== undefined) {
    const code = text(
      input.code,
      COMMUNITY_CODE_MIN_LENGTH,
      COMMUNITY_CODE_MAX_LENGTH,
    )?.toUpperCase();
    if (!code || !COMMUNITY_CODE_PATTERN.test(code)) return invalid("code", "Invalid code");
    if (db.communities.some((c) => c.id !== ignoreId && c.code.toUpperCase() === code)) {
      return conflict("A community with this code exists");
    }
    result.code = code;
  }
  if (!partial || input.name !== undefined) {
    const name = text(input.name, COMMUNITY_NAME_MIN_LENGTH, COMMUNITY_NAME_MAX_LENGTH);
    if (!name) return invalid("name", "Invalid name");
    result.name = name;
  }
  if (input.description !== undefined) {
    const description = String(input.description ?? "").trim();
    if (description.length > COMMUNITY_DESCRIPTION_MAX_LENGTH) {
      return invalid("description", "Too long");
    }
    result.description = description || null;
  }
  return result;
}

export const communityHandlers = [
  http.get(api("/communities"), ({ request }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const active = db.communities.filter((c) => c.status === "active");
    const found = search(request, active).map((c) => summary(c, user.id));
    return paginate(request, found);
  }),

  // Before "/communities/:communityId", which would also match "me".
  http.get(api("/communities/me"), ({ request }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const mine = db.memberships[user.id] ?? {};
    const joined = byStatus(request, db.communities)
      .filter((c) => mine[c.id])
      .map((c) => ({ ...summary(c, user.id), joinedAt: mine[c.id]! }))
      .sort((a, b) => b.joinedAt.localeCompare(a.joinedAt));
    return paginate(request, joined);
  }),

  http.get(api("/communities/:communityId"), ({ params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const community = find(params.communityId);
    return community ? ok(summary(community, user.id)) : notFound();
  }),

  http.post(api("/communities/:communityId/membership"), ({ params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const community = find(params.communityId);
    if (!community) return notFound();
    const mine = (db.memberships[user.id] ??= {});
    if (community.status === "archived") return conflict("This community is archived");
    if (mine[community.id]) return conflict("Already a member");
    const joinedAt = new Date().toISOString();
    mine[community.id] = joinedAt;
    return ok({ userId: user.id, communityId: community.id, joinedAt }, 201);
  }),

  http.delete(api("/communities/:communityId/membership"), ({ params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const id = String(params.communityId);
    if (!db.memberships[user.id]?.[id]) return notFound();
    delete db.memberships[user.id]![id];
    return noContent();
  }),

  http.get(api("/admin/communities"), ({ request }) => {
    const user = guard("admin");
    if (user instanceof Response) return user;
    const found = search(request, byStatus(request, db.communities));
    return paginate(
      request,
      found.map((c) => summary(c, user.id)),
    );
  }),

  http.post(api("/admin/communities"), async ({ request }) => {
    const user = guard("admin");
    if (user instanceof Response) return user;
    const input = readCommunity(await body(request), false);
    if (input instanceof Response) return input;
    const now = new Date().toISOString();
    const created: CommunityRecord = {
      id: communityId(nextNumber()),
      description: null,
      status: "active",
      createdAt: now,
      updatedAt: now,
      ...(input as { code: string; name: string }),
    };
    db.communities.push(created);
    return ok(created, 201);
  }),

  http.patch(api("/admin/communities/:communityId/archive"), ({ params }) => {
    const user = guard("admin");
    if (user instanceof Response) return user;
    const community = find(params.communityId);
    if (!community) return notFound();
    community.status = "archived";
    return ok(community);
  }),

  // Proposed to the backend; not built there yet.
  http.patch(api("/admin/communities/:communityId/unarchive"), ({ params }) => {
    const user = guard("admin");
    if (user instanceof Response) return user;
    const community = find(params.communityId);
    if (!community) return notFound();
    community.status = "active";
    return ok(community);
  }),

  http.patch(api("/admin/communities/:communityId"), async ({ request, params }) => {
    const user = guard("admin");
    if (user instanceof Response) return user;
    const community = find(params.communityId);
    if (!community) return notFound();
    const input = readCommunity(await body(request), true, community.id);
    if (input instanceof Response) return input;
    if (Object.keys(input).length === 0) return invalid("body", "Nothing to change");
    Object.assign(community, input, { updatedAt: new Date().toISOString() });
    return ok(community);
  }),
];
