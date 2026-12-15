"use client";

import { useEffect, useRef, useState } from "react";

import { removeDraft, writeDraft } from "./drafts";

const SAVE_DELAY_MS = 500;

/** Saves `values` shortly after they stop changing. Empty text removes the draft. */
export function useDraftSaver<T extends Record<string, string>>(key: string, values: T) {
  const json = JSON.stringify(values);
  const [savedJson, setSavedJson] = useState<string | null>(null);
  const discarded = useRef(false);
  const isEmpty = Object.values(values).every((value) => value.trim() === "");

  useEffect(() => {
    const timer = setTimeout(() => {
      // The first save after discard() is skipped: it would bring the posted text back.
      if (discarded.current) {
        discarded.current = false;
        return;
      }
      if (isEmpty) removeDraft(key);
      else writeDraft(key, JSON.parse(json));
      setSavedJson(json);
    }, SAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [json, key, isEmpty]);

  return {
    saved: !isEmpty && savedJson === json,
    /** After posting: delete the draft and stop saving. */
    discard() {
      discarded.current = true;
      removeDraft(key);
    },
  };
}
