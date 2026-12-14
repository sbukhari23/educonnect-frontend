"use client";

import { Flag, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Dialog } from "@/components/ui/Dialog";
import { IconButton } from "@/components/ui/IconButton";
import { Menu } from "@/components/ui/Menu";
import { LoadMore, Pagination } from "@/components/ui/Pagination";
import { Popover } from "@/components/ui/Popover";
import { Sheet } from "@/components/ui/Sheet";
import { Tabs } from "@/components/ui/Tabs";

export function OverlaysDemo() {
  const [page, setPage] = useState(1);
  const [chosen, setChosen] = useState("");
  return (
    <div className="flex flex-col gap-4">
      <Breadcrumbs
        items={[
          { label: "Communities", href: "/" },
          { label: "CS-212", href: "/" },
          { label: "Question" },
        ]}
      />
      <Tabs
        label="Community sections"
        tabs={[
          { value: "qa", label: "Q&A", content: <p>Questions appear here.</p> },
          { value: "resources", label: "Resources", content: <p>Files appear here.</p> },
          { value: "groups", label: "Groups", content: <p>Study groups appear here.</p> },
        ]}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Dialog
          trigger={<Button variant="secondary">Open dialog</Button>}
          title="Community guidelines"
          description="Be kind, cite your sources and do not post graded work."
        />
        <Sheet
          trigger={<Button variant="secondary">Open sheet</Button>}
          title="Filters"
          description="Narrow the list of resources."
        />
        <ConfirmDialog
          trigger={<Button variant="secondary">Leave community</Button>}
          title="Leave CS-212?"
          description="Your posts will stay visible."
          confirmLabel="Leave community"
          onConfirm={() => {}}
        />
        <Popover
          trigger={<Button variant="ghost">What is this?</Button>}
          label="About AI summaries"
        >
          AI can be wrong. Check the sources.
        </Popover>
        <Menu
          trigger={<IconButton label="More actions" icon={MoreHorizontal} />}
          items={[
            { label: "Edit", icon: Pencil, onSelect: () => setChosen("Edit") },
            { label: "Report", icon: Flag, onSelect: () => setChosen("Report") },
            {
              label: "Delete",
              icon: Trash2,
              destructive: true,
              onSelect: () => setChosen("Delete"),
            },
          ]}
        />
        {chosen && <p role="status">Chosen: {chosen}</p>}
      </div>
      <Pagination page={page} pageCount={5} onPageChange={setPage} />
      <LoadMore hasMore onLoadMore={() => {}} />
    </div>
  );
}
