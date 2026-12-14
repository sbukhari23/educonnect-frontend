import { Avatar as RadixAvatar } from "radix-ui";

import { cn } from "@/lib/cn";

export type AvatarProps = {
  name: string;
  src?: string;
  /** Shows a presence dot with a text equivalent. */
  online?: boolean;
  size?: "sm" | "lg";
  /** Set when the name is written next to the avatar, so it is not read twice. */
  decorative?: boolean;
  className?: string;
};

export function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "?";
  const last = words.length > 1 ? (words.at(-1)?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export function Avatar({ name, src, online, size = "sm", decorative, className }: AvatarProps) {
  const label = online ? `${name} (online)` : name;
  return (
    <span
      className={cn("relative inline-flex shrink-0", className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label })}
    >
      <RadixAvatar.Root
        className={cn(
          "inline-flex items-center justify-center overflow-hidden rounded-full bg-primary-600 font-semibold text-content-on-primary",
          size === "sm" ? "size-8 text-caption" : "size-16 text-h2",
        )}
      >
        {src && <RadixAvatar.Image src={src} alt="" className="size-full object-cover" />}
        <RadixAvatar.Fallback>{initials(name)}</RadixAvatar.Fallback>
      </RadixAvatar.Root>
      {online && (
        <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-surface bg-success" />
      )}
    </span>
  );
}
