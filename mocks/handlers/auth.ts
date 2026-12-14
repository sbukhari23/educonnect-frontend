// Better Auth routes: no envelope, errors are { message, code? }.
import { http, HttpResponse } from "msw/http";

import {
  currentMockUser,
  mockAccountFor,
  mockUser,
  setMockSession,
  setMockToken,
} from "@/lib/auth/mock";
import { NAME_MAX_LENGTH, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/lib/limits";

import { api, body, scenario, text } from "../http";

const MOCK_REASON = "Repeated posts that broke the community guidelines.";

const error = (status: number, message: string, code?: string) =>
  HttpResponse.json({ message, ...(code && { code }) }, { status });

const password = (value: unknown) => text(value, PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH);

export const authHandlers = [
  http.get(api("/auth/get-session"), () => {
    const user = currentMockUser();
    // A suspended account has had its sessions revoked.
    if (!user || user.status === "suspended") return HttpResponse.json(null);
    return HttpResponse.json({ session: { userId: user.id }, user });
  }),

  http.post(api("/auth/sign-in/email"), async ({ request }) => {
    const input = await body(request);
    if (scenario() === "locked") return error(429, "Too many failed attempts.");
    const account = mockAccountFor(String(input.email ?? ""));
    if (!account || !password(input.password)) return error(401, "Invalid email or password.");
    const user = mockUser(`mock-${account}`)!;
    if (user.status === "suspended")
      return error(403, `Your account has been suspended: ${MOCK_REASON}`);
    setMockSession(account);
    return HttpResponse.json({ redirect: false, token: "mock", user });
  }),

  http.post(api("/auth/sign-up/email"), async ({ request }) => {
    const input = await body(request);
    const name = text(input.name, 1, NAME_MAX_LENGTH);
    const email = text(input.email, 3, 254);
    if (!name) return error(400, "Name is required.");
    if (!email?.includes("@")) return error(400, "Invalid email.");
    if (!password(input.password)) return error(400, "Password is too short or too long.");
    if (mockAccountFor(email)) {
      return error(422, "User already exists.", "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL");
    }
    const role = input.role === "peer_mentor" ? "peer_mentor" : "student";
    const token = `mock-new.${role}.${encodeURIComponent(name)}`;
    setMockToken(token);
    return HttpResponse.json({ token: "mock", user: { ...mockUser(token)!, email } });
  }),

  http.post(api("/auth/sign-out"), () => {
    setMockSession(null);
    return HttpResponse.json({ success: true });
  }),
];
