import { z } from "zod";

import {
  POST_BODY_MAX_LENGTH,
  QUESTION_TITLE_MAX_LENGTH,
  QUESTION_TITLE_MIN_LENGTH,
} from "@/lib/limits";

export const resourceDetailsSchema = z.object({
  title: z
    .string()
    .trim()
    .min(QUESTION_TITLE_MIN_LENGTH, `Use at least ${QUESTION_TITLE_MIN_LENGTH} characters.`)
    .max(QUESTION_TITLE_MAX_LENGTH, `Use ${QUESTION_TITLE_MAX_LENGTH} characters or fewer.`),
  description: z
    .string()
    .trim()
    .max(
      POST_BODY_MAX_LENGTH,
      `Use ${POST_BODY_MAX_LENGTH.toLocaleString("en")} characters or fewer.`,
    ),
});

export type ResourceDetails = z.infer<typeof resourceDetailsSchema>;
export const resourceDraftSchema = z.object({ title: z.string(), description: z.string() });
