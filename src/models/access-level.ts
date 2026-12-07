import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of access for the container. */
export const AccessLevel = {
  ReadOnly: "READ_ONLY",
  ReadAndWrite: "READ_AND_WRITE",
} as const;
export type AccessLevel = (typeof AccessLevel)[keyof typeof AccessLevel] | (string & {});

export const accessLevelSchema: EnumSchema<AccessLevel> = s.enumOf<AccessLevel>(AccessLevel);
