"use client";

import { useEffect, useState } from "react";

import { checkHealth } from "@/lib/api/health";
import { isMockMode } from "@/lib/auth/mock";

import { Banner } from "../ui/Banner";
import { Button } from "../ui/Button";

export const SLOW_AFTER_MS = 3000;
export const WAKING_MESSAGE = "Starting the server, this can take up to a minute.";

/** Silent when the server answers quickly. Checks once per visit. */
export function ServerStatus() {
  const [state, setState] = useState<"ok" | "slow" | "down">("ok");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (isMockMode()) return;
    let current = true;
    const slow = setTimeout(() => current && setState("slow"), SLOW_AFTER_MS);
    checkHealth().then((healthy) => {
      clearTimeout(slow);
      if (current) setState(healthy ? "ok" : "down");
    });
    return () => {
      current = false;
      clearTimeout(slow);
    };
  }, [attempt]);

  if (state === "ok") return null;
  if (state === "slow") return <Banner tone="info">{WAKING_MESSAGE}</Banner>;
  return (
    <Banner
      tone="danger"
      action={
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setState("ok");
            setAttempt(attempt + 1);
          }}
        >
          Retry
        </Button>
      }
    >
      Cannot reach the server. Some things will not work.
    </Banner>
  );
}
