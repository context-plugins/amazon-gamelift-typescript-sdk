import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of fleet activity updates to the location. The status PENDING_UPDATE indicates that
 * StopFleetActions or StartFleetActions has been requested but the update has not yet been
 * completed for the location.
 */
export const UpdateStatus = {
  PendingUpdate: "PENDING_UPDATE",
} as const;
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus] | (string & {});

export const updateStatusSchema: EnumSchema<UpdateStatus> = s.enumOf<UpdateStatus>(UpdateStatus);
