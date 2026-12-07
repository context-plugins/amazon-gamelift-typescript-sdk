import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the stream group resource. Possible statuses include the following:
 * ACTIVATING: The stream group is deploying and isn't ready to host streams. ACTIVE: The stream
 * group is ready to host streams. ACTIVE_WITH_ERRORS: One or more locations in the stream group are
 * in an error state. Verify the details of individual locations and remove any locations which are
 * in error. DELETING: Amazon GameLift Streams is in the process of deleting the stream group.
 * ERROR: An error occurred when the stream group deployed. See StatusReason (returned by
 * CreateStreamGroup, GetStreamGroup, and Upd
 */
export const StatusUpdatinglocations = {
  Activating: "ACTIVATING",
  UpdatingLocations: "UPDATING_LOCATIONS",
  Active: "ACTIVE",
  ActiveWithErrors: "ACTIVE_WITH_ERRORS",
  Error: "ERROR",
  Deleting: "DELETING",
  Expired: "EXPIRED",
} as const;
export type StatusUpdatinglocations =
  | (typeof StatusUpdatinglocations)[keyof typeof StatusUpdatinglocations]
  | (string & {});

export const statusUpdatinglocationsSchema: EnumSchema<StatusUpdatinglocations> =
  s.enumOf<StatusUpdatinglocations>(StatusUpdatinglocations);
