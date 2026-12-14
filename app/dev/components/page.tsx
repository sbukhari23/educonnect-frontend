import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Gallery } from "./Gallery";

export const metadata: Metadata = {
  title: "Component gallery · EduConnect",
  robots: { index: false, follow: false },
};

export default function ComponentsPage() {
  // Development tool only. Production builds answer 404 unless ENABLE_DEV_GALLERY=1 (CI and e2e).
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_DEV_GALLERY !== "1") notFound();
  return <Gallery />;
}
