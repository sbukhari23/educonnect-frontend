import { CommunityShell } from "@/features/communities/components/CommunityShell";

export default async function CommunityLayout({ children, params }: LayoutProps<"/c/[code]">) {
  const { code } = await params;
  return <CommunityShell code={decodeURIComponent(code)}>{children}</CommunityShell>;
}
