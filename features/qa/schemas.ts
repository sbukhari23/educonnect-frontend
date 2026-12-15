import { z } from "zod";

import {
  POST_BODY_MAX_LENGTH,
  POST_BODY_MIN_LENGTH,
  QUESTION_TITLE_MAX_LENGTH,
  QUESTION_TITLE_MIN_LENGTH,
} from "@/lib/limits";

const postBody = (empty: string) =>
  z
    .string()
    .trim()
    .min(POST_BODY_MIN_LENGTH, empty)
    .max(
      POST_BODY_MAX_LENGTH,
      `Use ${POST_BODY_MAX_LENGTH.toLocaleString("en")} characters or fewer.`,
    );

export const postBodySchema = postBody("Write something first.");
export const bodyOnlySchema = z.object({ body: postBodySchema });

export const questionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(QUESTION_TITLE_MIN_LENGTH, `Use at least ${QUESTION_TITLE_MIN_LENGTH} characters.`)
    .max(QUESTION_TITLE_MAX_LENGTH, `Use ${QUESTION_TITLE_MAX_LENGTH} characters or fewer.`),
  body: postBody("Add details so others can help."),
});

export type QuestionValues = z.infer<typeof questionSchema>;

export const draftSchema = z.object({ title: z.string(), body: z.string() });
