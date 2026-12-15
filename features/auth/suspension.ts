// The log in answer is the only place the reason is given, so it is carried to /suspended
// in this tab's storage, not in the address.
import { ApiError } from "@/lib/api/errors";

export const SUSPENSION_KEY = "suspension-reason";

export const isSuspension = (error: unknown) =>
  error instanceof ApiError && error.status === 403 && /suspended/i.test(error.message);

/** The reason inside "Your account has been suspended: <reason>", if there is one. */
export function rememberSuspension(error: ApiError) {
  const reason = /suspended:\s*([\s\S]+)/i.exec(error.message)?.[1]?.trim();
  if (reason) sessionStorage.setItem(SUSPENSION_KEY, reason);
  else sessionStorage.removeItem(SUSPENSION_KEY);
}
