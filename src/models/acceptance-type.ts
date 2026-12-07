import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Player response to the proposed match. */
export const AcceptanceType = {
  Accept: "ACCEPT",
  Reject: "REJECT",
} as const;
export type AcceptanceType = (typeof AcceptanceType)[keyof typeof AcceptanceType] | (string & {});

export const acceptanceTypeSchema: EnumSchema<AcceptanceType> = s.enumOf<AcceptanceType>(AcceptanceType);
