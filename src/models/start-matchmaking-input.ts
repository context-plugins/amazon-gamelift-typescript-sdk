import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playerSchema, type Player } from "./player.js";

export type StartMatchmakingInput = {
  /**
   * A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon
   * GameLift Servers will generate one in the form of a UUID. Use this identifier to track the
   * matchmaking ticket status and retrieve match results.
   */
  ticketId?: string;
  /**
   * Name of the matchmaking configuration to use for this request. Matchmaking configurations must
   * exist in the same Region as this request. You can use either the configuration name or ARN
   * value.
   */
  configurationName: string;
  /**
   * Information on each player to be matched. This information must include a player ID, and may
   * contain player attributes and latency data to be used in the matchmaking process. After a
   * successful match, Player objects contain the name of the team the player is assigned to. You
   * can include up to 10 Players in a StartMatchmaking request.
   */
  players: Player[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMatchmakingInputSchema: Schema<StartMatchmakingInput> = s.object<StartMatchmakingInput>(
  {
    ticketId: s.optional(s.string()),
    configurationName: s.string(),
    players: s.array(s.lazy(() => playerSchema)),
    _keysMap: {
      ticketId: "TicketId",
      configurationName: "ConfigurationName",
      players: "Players",
    },
  },
  { additionalProperties: s.json() },
);
