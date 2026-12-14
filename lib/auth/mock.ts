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

export function mockUser(token: string | undefined): AuthUser | null {
  const account = mockAccounts.find((a) => token === `mock-${a}`);
  return account ? users[account] : null;
}

export function setMockSession(account: MockAccount | null) {
  const value = account ? `mock-${account}` : "";
  const age = account ? 1800 : 0;
  document.cookie = `${SESSION_COOKIE}=${value}; path=/; max-age=${age}; samesite=lax`;
}
