import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the scaling policy. The scaling policy can be in force only when in an ACTIVE
 * status. Scaling policies can be suspended for individual fleets. If the policy is suspended for a
 * fleet, the policy status does not change. ACTIVE -- The scaling policy can be used for
 * auto-scaling a fleet. UPDATE_REQUESTED -- A request to update the scaling policy has been
 * received. UPDATING -- A change is being made to the scaling policy. DELETE_REQUESTED -- A request
 * to delete the scaling policy has been received. DELETING -- The scaling policy is being deleted.
 * DELETED -- The scaling policy has
 */
export const StatusScalingPolicy = {
  Active: "ACTIVE",
  UpdateRequested: "UPDATE_REQUESTED",
  Updating: "UPDATING",
  DeleteRequested: "DELETE_REQUESTED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Error: "ERROR",
} as const;
export type StatusScalingPolicy =
  | (typeof StatusScalingPolicy)[keyof typeof StatusScalingPolicy]
  | (string & {});

export const statusScalingPolicySchema: EnumSchema<StatusScalingPolicy> =
  s.enumOf<StatusScalingPolicy>(StatusScalingPolicy);
