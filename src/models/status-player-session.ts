import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the player session. Possible player session statuses include the following:
 * RESERVED -- The player session request has been received, but the player has not yet connected to
 * the server process and/or been validated. ACTIVE -- The player has been validated by the server
 * process and is currently connected. COMPLETED -- The player connection has been dropped. TIMEDOUT
 * -- A player session request was received, but the player did not connect and/or was not validated
 * within the timeout limit (60 seconds).
 */
export const StatusPlayerSession = {
  Reserved: "RESERVED",
  Active: "ACTIVE",
  Completed: "COMPLETED",
  Timedout: "TIMEDOUT",
} as const;
export type StatusPlayerSession =
  | (typeof StatusPlayerSession)[keyof typeof StatusPlayerSession]
  | (string & {});

export const statusPlayerSessionSchema: EnumSchema<StatusPlayerSession> =
  s.enumOf<StatusPlayerSession>(StatusPlayerSession);
