import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of updates to the fleet's port settings in the requested fleet location. A
 * status of PENDING_UPDATE indicates that an update was requested for the fleet but has not yet
 * been completed for the location.
 */
export const UpdateStatusDescribeFleetPortSettingsOutput = {
  PendingUpdate: "PENDING_UPDATE",
} as const;
export type UpdateStatusDescribeFleetPortSettingsOutput =
  | (typeof UpdateStatusDescribeFleetPortSettingsOutput)[keyof typeof UpdateStatusDescribeFleetPortSettingsOutput]
  | (string & {});

export const updateStatusDescribeFleetPortSettingsOutputSchema: EnumSchema<UpdateStatusDescribeFleetPortSettingsOutput> =
  s.enumOf<UpdateStatusDescribeFleetPortSettingsOutput>(UpdateStatusDescribeFleetPortSettingsOutput);
