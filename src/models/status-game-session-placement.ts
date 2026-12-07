import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the game session placement request. PENDING -- The placement request is in the
 * queue waiting to be processed. Game session properties are not yet final. FULFILLED -- A new game
 * session has been successfully placed. Game session properties are now final. CANCELLED -- The
 * placement request was canceled. TIMED_OUT -- A new game session was not successfully created
 * before the time limit expired. You can resubmit the placement request as needed. FAILED -- Amazon
 * GameLift Servers is not able to complete the process of placing the game session. Common reasons
 * are the game session te
 */
export const StatusGameSessionPlacement = {
  Pending: "PENDING",
  Fulfilled: "FULFILLED",
  Cancelled: "CANCELLED",
  TimedOut: "TIMED_OUT",
  Failed: "FAILED",
} as const;
export type StatusGameSessionPlacement =
  | (typeof StatusGameSessionPlacement)[keyof typeof StatusGameSessionPlacement]
  | (string & {});

export const statusGameSessionPlacementSchema: EnumSchema<StatusGameSessionPlacement> =
  s.enumOf<StatusGameSessionPlacement>(StatusGameSessionPlacement);
