import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This value is set of locations, including their name, current status, and capacities. A location
 * can be in one of the following states: ACTIVATING: Amazon GameLift Streams is preparing the
 * location. You cannot stream from, scale the capacity of, or remove this location yet. ACTIVE: The
 * location is provisioned with initial capacity. You can now stream from, scale the capacity of, or
 * remove this location. ERROR: Amazon GameLift Streams failed to set up this location. The
 * StatusReason field describes the error. You can remove this location and try to add it again.
 * REMOVING: Amazon GameLift Stream
 */
export const StatusAmazonGameLiftOperationsApi = {
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Error: "ERROR",
  Removing: "REMOVING",
} as const;
export type StatusAmazonGameLiftOperationsApi =
  | (typeof StatusAmazonGameLiftOperationsApi)[keyof typeof StatusAmazonGameLiftOperationsApi]
  | (string & {});

export const statusAmazonGameLiftOperationsApiSchema: EnumSchema<StatusAmazonGameLiftOperationsApi> =
  s.enumOf<StatusAmazonGameLiftOperationsApi>(StatusAmazonGameLiftOperationsApi);
