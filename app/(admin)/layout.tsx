import { AdminShell } from "@/components/layout/AdminShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Placeholder user until the role check (P3.5).
  return <AdminShell user={{ name: "Sana Noor", role: "admin" }}>{children}</AdminShell>;
}
