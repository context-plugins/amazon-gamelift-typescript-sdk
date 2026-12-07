import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the compute. A compute must have an ACTIVE status to host game sessions. Valid
 * values include PENDING, ACTIVE, TERMINATING, and IMPAIRED. While the ComputeStatus enum type is
 * valid for Container based servers, the result may also include other non-enumerated string values
 * such as "Active" for fleets which are not Container-based.
 */
export const ComputeStatus = {
  Pending: "PENDING",
  Active: "ACTIVE",
  Terminating: "TERMINATING",
  Impaired: "IMPAIRED",
} as const;
export type ComputeStatus = (typeof ComputeStatus)[keyof typeof ComputeStatus] | (string & {});

export const computeStatusSchema: EnumSchema<ComputeStatus> = s.enumOf<ComputeStatus>(ComputeStatus);
