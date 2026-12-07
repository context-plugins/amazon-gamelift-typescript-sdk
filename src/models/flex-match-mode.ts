import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether this matchmaking configuration is being used with Amazon GameLift Servers
 * hosting or as a standalone matchmaking solution. STANDALONE - FlexMatch forms matches and returns
 * match information, including players and team assignments, in a MatchmakingSucceeded event.
 * WITH_QUEUE - FlexMatch forms matches and uses the specified Amazon GameLift Servers queue to
 * start a game session for the match.
 */
export const FlexMatchMode = {
  Standalone: "STANDALONE",
  WithQueue: "WITH_QUEUE",
} as const;
export type FlexMatchMode = (typeof FlexMatchMode)[keyof typeof FlexMatchMode] | (string & {});

export const flexMatchModeSchema: EnumSchema<FlexMatchMode> = s.enumOf<FlexMatchMode>(FlexMatchMode);
