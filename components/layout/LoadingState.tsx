"use client";

import { useEffect, useState } from "react";

import { SkeletonList } from "../ui/Skeleton";
import { SLOW_AFTER_MS, WAKING_MESSAGE } from "./ServerStatus";

/** Skeletons, plus an explanation if the server takes a while to answer. */
export function LoadingState() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col gap-4 p-4">
      <SkeletonList rows={4} />
      <p role="status" className="text-body-sm text-content-secondary">
        {slow && WAKING_MESSAGE}
      </p>
    </div>
  );
}
