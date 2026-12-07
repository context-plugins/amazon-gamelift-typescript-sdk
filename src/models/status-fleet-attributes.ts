import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the fleet. Possible fleet statuses include the following: NEW -- A new fleet
 * resource has been defined and Amazon GameLift Servers has started creating the fleet. Desired
 * instances is set to 1. DOWNLOADING/VALIDATING/BUILDING -- Amazon GameLift Servers is downloading
 * the game server build, running install scripts, and then validating the build files. When
 * complete, Amazon GameLift Servers launches a fleet instance. ACTIVATING -- Amazon GameLift
 * Servers is launching a game server process and testing its connectivity with the Amazon GameLift
 * Servers service. ACTIVE -- The fleet
 */
export const StatusFleetAttributes = {
  New: "NEW",
  Downloading: "DOWNLOADING",
  Validating: "VALIDATING",
  Building: "BUILDING",
  Activating: "ACTIVATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Error: "ERROR",
  Terminated: "TERMINATED",
  NotFound: "NOT_FOUND",
  Expired: "EXPIRED",
} as const;
export type StatusFleetAttributes =
  | (typeof StatusFleetAttributes)[keyof typeof StatusFleetAttributes]
  | (string & {});

export const statusFleetAttributesSchema: EnumSchema<StatusFleetAttributes> =
  s.enumOf<StatusFleetAttributes>(StatusFleetAttributes);
