import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResumeAction = {
  ReplaceInstanceTypes: "REPLACE_INSTANCE_TYPES",
} as const;
export type ResumeAction = (typeof ResumeAction)[keyof typeof ResumeAction] | (string & {});

export const resumeActionSchema: EnumSchema<ResumeAction> = s.enumOf<ResumeAction>(ResumeAction);
