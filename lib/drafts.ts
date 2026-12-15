import { type z } from "zod";

// Long text is saved in this browser while it is typed, so a closed tab or a lost connection
// does not lose it. Drafts are removed when posted, and when the user logs out or the session ends.
const PREFIX = "draft:";

export const draftKey = (kind: string, id: string) => `${PREFIX}${kind}:${id}`;

export function readDraft<T>(key: string, schema: z.ZodType<T>): T | null {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? schema.safeParse(JSON.parse(raw)) : null;
    return parsed?.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function writeDraft(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is full or blocked: the text stays on screen, it is just not kept.
  }
}

export function removeDraft(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing was saved.
  }
}

export function clearDrafts() {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(PREFIX)) localStorage.removeItem(key);
    }
  } catch {
    // Nothing was saved.
  }
}
