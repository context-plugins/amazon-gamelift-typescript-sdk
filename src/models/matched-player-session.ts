import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchedPlayerSession = {
  /** A unique identifier for a player */
  playerId?: string;
  /**
   * A unique identifier for a player session. PlayerSessionId will only be populated for player
   * sessions that are in ACTIVE or RESERVED status when the ticket is completed.
   */
  playerSessionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchedPlayerSessionSchema: Schema<MatchedPlayerSession> = s.object<MatchedPlayerSession>(
  {
    playerId: s.optional(s.string()),
    playerSessionId: s.optional(s.string()),
    _keysMap: {
      playerId: "PlayerId",
      playerSessionId: "PlayerSessionId",
    },
  },
  { additionalProperties: s.json() },
);
