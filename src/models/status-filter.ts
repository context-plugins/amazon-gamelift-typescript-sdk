import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Scaling policy status to filter results on. A scaling policy is only in force when in an ACTIVE
 * status. ACTIVE -- The scaling policy is currently in force. UPDATEREQUESTED -- A request to
 * update the scaling policy has been received. UPDATING -- A change is being made to the scaling
 * policy. DELETEREQUESTED -- A request to delete the scaling policy has been received. DELETING --
 * The scaling policy is being deleted. DELETED -- The scaling policy has been deleted. ERROR -- An
 * error occurred in creating the policy. It should be removed and recreated.
 */
export const StatusFilter = {
  Active: "ACTIVE",
  UpdateRequested: "UPDATE_REQUESTED",
  Updating: "UPDATING",
  DeleteRequested: "DELETE_REQUESTED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Error: "ERROR",
} as const;
export type StatusFilter = (typeof StatusFilter)[keyof typeof StatusFilter] | (string & {});

export const statusFilterSchema: EnumSchema<StatusFilter> = s.enumOf<StatusFilter>(StatusFilter);
