"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { recordVisit } from "@/lib/history";

export function HistoryTracker() {
  const pathname = usePathname();
  useEffect(() => recordVisit(pathname), [pathname]);
  return null;
}
