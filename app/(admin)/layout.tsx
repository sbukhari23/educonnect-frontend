import { AdminShell } from "@/components/layout/AdminShell";
import { requireAdmin } from "@/lib/auth/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { name, role } = await requireAdmin();
  return <AdminShell user={{ name, role }}>{children}</AdminShell>;
}
