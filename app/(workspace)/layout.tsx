import { WorkspaceWithCourses } from "@/features/communities/components/WorkspaceWithCourses";
import { requireUser } from "@/lib/auth/session";

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { name, role } = await requireUser();
  return <WorkspaceWithCourses user={{ name, role }}>{children}</WorkspaceWithCourses>;
}
