import type { Metadata } from "next";

import { HomeScreen } from "@/features/home/HomeScreen";
import { requireUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Home" };

export default async function HomePage() {
  const { name } = await requireUser();
  return <HomeScreen firstName={name.split(" ")[0] ?? name} />;
}
