// Mock sign-in for NEXT_PUBLIC_API_MOCK=1, until MSW and the auth screens exist. It sets the same
// cookie name as Better Auth, so the guards behave as they do with the real backend.
import type { AuthUser, UserRole } from "@/lib/api/types";

export const SESSION_COOKIE = "better-auth.session_token";

export const mockAccounts = ["student", "admin", "suspended"] as const;
export type MockAccount = (typeof mockAccounts)[number];

export const isMockMode = () => process.env.NEXT_PUBLIC_API_MOCK === "1";

function user(id: string, name: string, role: UserRole): AuthUser {
  return {
    id,
    name,
    email: `${id}@university.edu`,
    emailVerified: false,
    role,
    status: "active",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

const users: Record<MockAccount, AuthUser> = {
  student: user("mock-student", "Ayesha Khan", "student"),
  admin: user("mock-admin", "Sana Noor", "admin"),
  suspended: { ...user("mock-suspended", "Bilal Ahmed", "student"), status: "suspended" },
};

/** Accounts made with mock sign-up live in the token: "mock-new.<role>.<name>". */
const SIGNED_UP = /^mock-new\.(student|peer_mentor)\.(.+)$/;

export function mockUser(token: string | undefined): AuthUser | null {
  const account = mockAccounts.find((a) => token === `mock-${a}`);
  if (account) return users[account];
  const [, role, name] = SIGNED_UP.exec(token ?? "") ?? [];
  return name ? user("mock-new", decodeURIComponent(name), role as UserRole) : null;
}

/** The mock account for an email, used by mock sign-in. */
export const mockAccountFor = (email: string) =>
  mockAccounts.find((a) => users[a].email === email.trim().toLowerCase());

export function setMockToken(token: string) {
  const age = token ? 1800 : 0;
  document.cookie = `${SESSION_COOKIE}=${token}; path=/; max-age=${age}; samesite=lax`;
}

export function setMockSession(account: MockAccount | null) {
  setMockToken(account ? `mock-${account}` : "");
}

/** The signed-in mock user, read from this browser's cookie. */
export function currentMockUser() {
  const match = document.cookie.split("; ").find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  return mockUser(match?.slice(SESSION_COOKIE.length + 1));
}
