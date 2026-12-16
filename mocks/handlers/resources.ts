// Mirrors backend src/modules/resources, commit 7888189.
import { http } from "msw/http";

import type { Resource } from "@/lib/api/types";
import { fileTypeOfMime, validateFile } from "@/lib/files";
import {
  POST_BODY_MAX_LENGTH,
  QUESTION_TITLE_MAX_LENGTH,
  QUESTION_TITLE_MIN_LENGTH,
  SIGNED_URL_EXPIRY_SECONDS,
} from "@/lib/limits";

import { db, type MockResource, nextId, personOf } from "../data/db";
import {
  api,
  body,
  fail,
  forbidden,
  guard,
  invalid,
  noContent,
  notFound,
  ok,
  paginate,
  scenario,
  text,
} from "../http";

const resource = (r: MockResource): Resource => ({
  id: r.id,
  communityId: r.communityId,
  title: r.title,
  description: r.description,
  status: r.status,
  file: r.file && {
    id: r.id,
    originalName: r.file.name,
    mimeType: r.file.mimeType,
    fileType: fileTypeOfMime(r.file.mimeType),
    sizeBytes: r.file.sizeBytes,
    sha256: "0".repeat(64),
    createdAt: r.createdAt,
  },
  author: personOf(r.authorId),
  isEdited: r.editedAt !== null,
  createdAt: r.createdAt,
  editedAt: r.editedAt,
});

const find = (id: unknown) => db.resources.find((r) => r.id === id);
const isMember = (userId: string, communityId: string) =>
  Boolean(db.memberships[userId]?.[communityId]) &&
  db.communities.some((c) => c.id === communityId && c.status === "active");

const titleOf = (input: Record<string, unknown>) =>
  text(input.title, QUESTION_TITLE_MIN_LENGTH, QUESTION_TITLE_MAX_LENGTH);
const descriptionOf = (value: unknown) => {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed.length <= POST_BODY_MAX_LENGTH ? trimmed || null : undefined;
};

/** The resource, if the user may see it: unfinished uploads are visible to their owner only. */
function visible(id: unknown, userId: string) {
  const r = find(id);
  return r && (r.status === "published" || r.authorId === userId) ? r : undefined;
}

export const resourceHandlers = [
  http.get(api("/communities/:communityId/resources"), ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    if (!db.communities.some((c) => c.id === params.communityId)) return notFound();
    const kind = new URL(request.url).searchParams.get("type");
    const list = db.resources
      .filter((r) => r.communityId === params.communityId && r.status === "published")
      .map(resource)
      .filter((r) => !kind || r.file?.fileType === kind)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return paginate(request, list);
  }),

  http.post(api("/communities/:communityId/resources"), async ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const communityId = String(params.communityId);
    if (!db.communities.some((c) => c.id === communityId)) return notFound();
    if (!isMember(user.id, communityId)) return forbidden();
    const input = await body(request);
    const title = titleOf(input);
    const description = descriptionOf(input.description);
    if (!title) return invalid("title", "Write between 5 and 200 characters");
    if (description === undefined) return invalid("description", "Too long");
    const created: MockResource = {
      id: nextId(),
      communityId,
      authorId: user.id,
      title,
      description,
      status: "awaiting_file",
      file: null,
      createdAt: new Date().toISOString(),
      editedAt: null,
    };
    db.resources.push(created);
    return ok(resource(created), 201);
  }),

  http.post(api("/resources/:resourceId/file"), async ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const r = visible(params.resourceId, user.id);
    if (!r) return notFound();
    if (r.authorId !== user.id) return forbidden();
    if (r.status !== "awaiting_file") return fail(409, "CONFLICT", "A file is already uploaded");
    if (scenario() === "uploadfail") {
      return fail(503, "SERVICE_UNAVAILABLE", "File storage is unavailable");
    }
    // jsdom (unit tests) sends a body that cannot be read here; the browser's worker can read it.
    const form = await request.formData().catch(() => null);
    const entry = form?.get("file");
    if (form && (!entry || typeof entry === "string")) return invalid("file", "Choose a file");
    // Not `instanceof File`: the File class differs between the page and the request body.
    const file = entry as File | undefined;
    const problem = file && validateFile(file);
    if (problem) return invalid("file", problem);
    let url = "/mock/sample.pdf";
    try {
      if (file) url = URL.createObjectURL(file);
    } catch {
      // No object URLs here (tests): the sample file stands in.
    }
    r.file = file
      ? { name: file.name, mimeType: file.type, sizeBytes: file.size, url }
      : { name: "upload.pdf", mimeType: "application/pdf", sizeBytes: 1024, url };
    r.status = "published";
    return ok(resource(r), 201);
  }),

  ...["preview", "download"].map((disposition) =>
    http.get(api(`/resources/:resourceId/${disposition}`), ({ params }) => {
      const user = guard();
      if (user instanceof Response) return user;
      const r = visible(params.resourceId, user.id);
      if (!r?.file) return notFound();
      return ok({
        url: r.file.url,
        expiresAt: new Date(Date.now() + SIGNED_URL_EXPIRY_SECONDS * 1000).toISOString(),
      });
    }),
  ),

  http.get(api("/resources/:resourceId"), ({ params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const r = visible(params.resourceId, user.id);
    return r ? ok(resource(r)) : notFound();
  }),

  http.patch(api("/resources/:resourceId"), async ({ request, params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const r = visible(params.resourceId, user.id);
    if (!r) return notFound();
    if (r.authorId !== user.id) return forbidden();
    const input = await body(request);
    if (input.title === undefined && input.description === undefined) {
      return invalid("title", "Nothing to change");
    }
    const title = input.title === undefined ? r.title : titleOf(input);
    const description =
      input.description === undefined ? r.description : descriptionOf(input.description);
    if (!title) return invalid("title", "Write between 5 and 200 characters");
    if (description === undefined) return invalid("description", "Too long");
    Object.assign(r, { title, description, editedAt: new Date().toISOString() });
    return ok(resource(r));
  }),

  http.delete(api("/resources/:resourceId"), ({ params }) => {
    const user = guard();
    if (user instanceof Response) return user;
    const r = visible(params.resourceId, user.id);
    if (!r) return notFound();
    if (r.authorId !== user.id) return forbidden();
    db.resources = db.resources.filter((item) => item !== r);
    return noContent();
  }),
];
