import { WorkspaceShell } from "@/components/layout/WorkspaceShell";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  // Placeholder user until the session check (P3.5).
  return (
    <WorkspaceShell user={{ name: "Ayesha Khan", role: "student" }}>{children}</WorkspaceShell>
  );
}
