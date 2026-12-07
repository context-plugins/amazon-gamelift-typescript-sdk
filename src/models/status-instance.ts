import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the instance. Possible statuses include the following: PENDING -- The instance
 * is in the process of being created and launching server processes as defined in the fleet's
 * run-time configuration. ACTIVE -- The instance has been successfully created and at least one
 * server process has successfully launched and reported back to Amazon GameLift Servers that it is
 * ready to host a game session. The instance is now considered ready to host game sessions.
 * TERMINATING -- The instance is in the process of shutting down. This may happen to reduce
 * capacity during a scaling down event or
 */
export const StatusInstance = {
  Pending: "PENDING",
  Active: "ACTIVE",
  Terminating: "TERMINATING",
} as const;
export type StatusInstance = (typeof StatusInstance)[keyof typeof StatusInstance] | (string & {});

export const statusInstanceSchema: EnumSchema<StatusInstance> = s.enumOf<StatusInstance>(StatusInstance);
