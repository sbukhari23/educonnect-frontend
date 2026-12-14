import { describe, expect, it } from "vitest";

import { MAX_RESOURCE_FILE_BYTES, RESOURCE_FILE_TYPES } from "@/lib/limits";

describe("resource upload limits (FR-044)", () => {
  it("accepts exactly the listed types, and no ZIP", () => {
    expect(Object.keys(RESOURCE_FILE_TYPES).sort()).toEqual([
      "docx",
      "jpeg",
      "jpg",
      "mp4",
      "pdf",
      "png",
      "pptx",
      "txt",
    ]);
  });

  it("caps files at 25 MB", () => {
    expect(MAX_RESOURCE_FILE_BYTES).toBe(26_214_400);
  });
});
