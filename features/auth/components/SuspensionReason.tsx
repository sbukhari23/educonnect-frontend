"use client";

import { useSyncExternalStore } from "react";

import { Card } from "@/components/ui/Card";

import { SUSPENSION_KEY } from "../suspension";

const subscribe = () => () => {};

export function SuspensionReason() {
  const reason = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(SUSPENSION_KEY),
    () => null,
  );
  if (!reason) return null;
  return (
    <Card as="section" className="flex flex-col gap-2">
      <h2 className="text-h3">Reason</h2>
      <p className="text-body">{reason}</p>
    </Card>
  );
}
