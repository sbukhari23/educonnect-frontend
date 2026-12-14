"use client";

import { LogOut } from "lucide-react";

import type { UserRole } from "@/lib/api/types";
import { cn } from "@/lib/cn";

import { Avatar } from "../ui/Avatar";
import { Menu } from "../ui/Menu";
import { focusRing } from "../ui/styles";
import { roleLabels } from "./navigation";

export type ShellUser = { name: string; role: UserRole };

export function AccountMenu({ user, onLogOut }: { user: ShellUser; onLogOut: () => void }) {
  return (
    <Menu
      trigger={
        <button
          type="button"
          aria-label={`Account menu for ${user.name}`}
          className={cn(
            "inline-flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-overlay-hover",
            focusRing,
          )}
        >
          <Avatar name={user.name} decorative />
        </button>
      }
      header={
        <>
          <p className="font-semibold">{user.name}</p>
          <p className="text-content-secondary">{roleLabels[user.role]}</p>
        </>
      }
      items={[{ label: "Log out", icon: LogOut, onSelect: onLogOut }]}
    />
  );
}
