import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
import { requireUser } from "@/lib/auth/session";

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { name, role } = await requireUser();
  return <WorkspaceShell user={{ name, role }}>{children}</WorkspaceShell>;
}
