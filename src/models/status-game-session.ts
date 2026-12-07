import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the game session. A game session must have an ACTIVE status to have player
 * sessions.
 */
export const StatusGameSession = {
  Active: "ACTIVE",
  Activating: "ACTIVATING",
  Terminated: "TERMINATED",
  Terminating: "TERMINATING",
  Error: "ERROR",
} as const;
export type StatusGameSession = (typeof StatusGameSession)[keyof typeof StatusGameSession] | (string & {});

export const statusGameSessionSchema: EnumSchema<StatusGameSession> =
  s.enumOf<StatusGameSession>(StatusGameSession);
