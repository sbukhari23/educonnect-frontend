"use client";

import { AiLabel } from "@/components/ui/AiLabel";
import { Badge } from "@/components/ui/Badge";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { InlineAlert } from "@/components/ui/InlineAlert";
import { type Status, StatusChip } from "@/components/ui/StatusChip";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import type { Tone } from "@/components/ui/tones";

const toneList: Tone[] = ["info", "success", "warning", "danger"];
const statusList: Status[] = [
  "published",
  "held",
  "pending",
  "removed",
  "accepted",
  "verified",
  "closed",
  "locked",
];

function ToastButtons() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={() => toast({ title: "Answer posted" })}>
        Show success toast
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast({ tone: "danger", title: "Upload failed", description: "Your details are saved." })
        }
      >
        Show error toast
      </Button>
    </div>
  );
}

export function FeedbackDemo() {
  return (
    <div className="flex flex-col gap-4">
      {toneList.map((tone) => (
        <InlineAlert key={tone} tone={tone} title={`${tone} alert`}>
          Your post is being reviewed and will appear once approved.
        </InlineAlert>
      ))}
      <Banner
        action={
          <Button size="sm" variant="secondary">
            Retry
          </Button>
        }
      >
        Smart search is unavailable. Showing keyword results.
      </Banner>
      <ToastProvider>
        <ToastButtons />
      </ToastProvider>
      <div className="flex flex-wrap items-center gap-2">
        <Badge label="unread messages">5</Badge>
        <Badge>Today</Badge>
        {statusList.map((status) => (
          <StatusChip key={status} status={status} />
        ))}
        <AiLabel />
        <AiLabel kind="ranked" />
        <AiLabel kind="keyword" />
      </div>
    </div>
  );
}
