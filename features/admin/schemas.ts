import { z } from "zod";

import {
  COMMUNITY_CODE_MAX_LENGTH,
  COMMUNITY_CODE_MIN_LENGTH,
  COMMUNITY_CODE_PATTERN,
  COMMUNITY_DESCRIPTION_MAX_LENGTH,
  COMMUNITY_NAME_MAX_LENGTH,
  COMMUNITY_NAME_MIN_LENGTH,
} from "@/lib/limits";

export const communityFormSchema = z.object({
  code: z
    .string()
    .trim()
    .min(COMMUNITY_CODE_MIN_LENGTH, `Use at least ${COMMUNITY_CODE_MIN_LENGTH} characters.`)
    .max(COMMUNITY_CODE_MAX_LENGTH, `Use ${COMMUNITY_CODE_MAX_LENGTH} characters or fewer.`)
    .refine(
      (value) => COMMUNITY_CODE_PATTERN.test(value.toUpperCase()),
      "Use letters, numbers, spaces, - and / only, starting with a letter or number.",
    ),
  name: z
    .string()
    .trim()
    .min(COMMUNITY_NAME_MIN_LENGTH, `Use at least ${COMMUNITY_NAME_MIN_LENGTH} characters.`)
    .max(COMMUNITY_NAME_MAX_LENGTH, `Use ${COMMUNITY_NAME_MAX_LENGTH} characters or fewer.`),
  description: z
    .string()
    .trim()
    .max(
      COMMUNITY_DESCRIPTION_MAX_LENGTH,
      `Use ${COMMUNITY_DESCRIPTION_MAX_LENGTH} characters or fewer.`,
    ),
});

export type CommunityFormValues = z.infer<typeof communityFormSchema>;
