import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the fleet's scaling policies in a requested fleet location. The status
 * PENDING_UPDATE indicates that an update was requested for the fleet but has not yet been
 * completed for the location.
 */
export const UpdateStatusScalingPolicy = {
  PendingUpdate: "PENDING_UPDATE",
} as const;
export type UpdateStatusScalingPolicy =
  | (typeof UpdateStatusScalingPolicy)[keyof typeof UpdateStatusScalingPolicy]
  | (string & {});

export const updateStatusScalingPolicySchema: EnumSchema<UpdateStatusScalingPolicy> =
  s.enumOf<UpdateStatusScalingPolicy>(UpdateStatusScalingPolicy);
