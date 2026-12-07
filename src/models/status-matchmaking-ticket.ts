import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the matchmaking request. QUEUED -- The matchmaking request has been received
 * and is currently waiting to be processed. SEARCHING -- The matchmaking request is currently being
 * processed. REQUIRES_ACCEPTANCE -- A match has been proposed and the players must accept the
 * match. This status is used only with requests that use a matchmaking configuration with a player
 * acceptance requirement. PLACING -- The FlexMatch engine has matched players and is in the process
 * of placing a new game session for the match. COMPLETED -- Players have been matched and a game
 * session is ready to host
 */
export const StatusMatchmakingTicket = {
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Placing: "PLACING",
  Queued: "QUEUED",
  RequiresAcceptance: "REQUIRES_ACCEPTANCE",
  Searching: "SEARCHING",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusMatchmakingTicket =
  | (typeof StatusMatchmakingTicket)[keyof typeof StatusMatchmakingTicket]
  | (string & {});

export const statusMatchmakingTicketSchema: EnumSchema<StatusMatchmakingTicket> =
  s.enumOf<StatusMatchmakingTicket>(StatusMatchmakingTicket);
