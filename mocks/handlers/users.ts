import { http } from "msw/http";

import { mockUser } from "@/lib/auth/mock";
import { SUSPENSION_REASON_MAX_LENGTH } from "@/lib/limits";

import { api, body, fail, guard, invalid, notFound, ok } from "../http";

export const userHandlers = [
  http.get(api("/users/me"), () => {
    const user = guard();
    if (user instanceof Response) return user;
    const { id, name, email, role, status } = user;
    return ok({ id, name, email, role, status });
  }),

  http.patch(api("/admin/users/:userId/status"), async ({ request, params }) => {
    const admin = guard("admin");
    if (admin instanceof Response) return admin;
    const target = mockUser(String(params.userId));
    if (!target) return notFound();
    const input = await body(request);
    const status = input.status;
    if (status !== "active" && status !== "suspended") return invalid("status", "Unknown status");
    const reason = typeof input.suspensionReason === "string" ? input.suspensionReason : null;
    if (reason && reason.length > SUSPENSION_REASON_MAX_LENGTH) {
      return invalid("suspensionReason", "Too long");
    }
    if (target.id === admin.id && status === "suspended") {
      return fail(400, "BAD_REQUEST", "You cannot suspend yourself");
    }
    const { id, name, email, role } = target;
    return ok({ id, name, email, role, status, suspensionReason: reason });
  }),
];
