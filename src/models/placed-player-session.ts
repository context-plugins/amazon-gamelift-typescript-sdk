import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlacedPlayerSession = {
  /** A unique identifier for a player that is associated with this player session. */
  playerId?: string;
  /** A unique identifier for a player session. */
  playerSessionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const placedPlayerSessionSchema: Schema<PlacedPlayerSession> = s.object<PlacedPlayerSession>(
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
