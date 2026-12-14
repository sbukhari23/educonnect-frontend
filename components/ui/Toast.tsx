"use client";

import { X } from "lucide-react";
import { Toast as RadixToast } from "radix-ui";
import { createContext, type ReactNode, useCallback, useContext, useState } from "react";

import { cn } from "@/lib/cn";

import { focusRing } from "./styles";
import { type Tone, tones } from "./tones";

export type ToastOptions = { title: string; description?: string; tone?: Tone };

type ToastItem = ToastOptions & { id: number; open: boolean };

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

export function useToast() {
  const toast = useContext(ToastContext);
  if (!toast) throw new Error("useToast needs a ToastProvider");
  return toast;
}

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((options: ToastOptions) => {
    nextId += 1;
    const item = { ...options, id: nextId, open: true };
    setItems((current) => [...current.filter((i) => i.open), item]);
  }, []);

  function close(id: number) {
    setItems((current) => current.map((i) => (i.id === id ? { ...i, open: false } : i)));
  }

  return (
    <ToastContext.Provider value={toast}>
      <RadixToast.Provider label="Notification">
        {children}
        {items.map(({ id, open, title, description, tone = "success" }) => {
          const { icon: Icon, label, text, border } = tones[tone];
          return (
            <RadixToast.Root
              key={id}
              open={open}
              onOpenChange={(next) => !next && close(id)}
              // Errors stay until dismissed.
              duration={tone === "danger" ? Number.POSITIVE_INFINITY : 6000}
              className={cn(
                "flex items-start gap-3 rounded-control border bg-surface p-3 shadow-lg",
                border,
                focusRing,
              )}
            >
              <Icon aria-hidden="true" className={cn("mt-1 size-4 shrink-0", text)} />
              <div className="min-w-0 flex-1 self-center text-body-sm">
                <RadixToast.Title className="font-semibold">
                  <span className="sr-only">{label}: </span>
                  {title}
                </RadixToast.Title>
                {description && <RadixToast.Description>{description}</RadixToast.Description>}
              </div>
              <RadixToast.Close
                aria-label="Dismiss"
                className={cn(
                  "inline-flex size-12 shrink-0 items-center justify-center rounded-control hover:bg-overlay-hover",
                  focusRing,
                )}
              >
                <X aria-hidden="true" className="size-4" />
              </RadixToast.Close>
            </RadixToast.Root>
          );
        })}
        <RadixToast.Viewport className="fixed bottom-0 right-0 z-50 flex w-full max-w-sm flex-col gap-2 p-4" />
      </RadixToast.Provider>
    </ToastContext.Provider>
  );
}
