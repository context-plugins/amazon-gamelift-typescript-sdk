import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DesiredPlayerSession = {
  /** A unique identifier for a player to associate with the player session. */
  playerId?: string;
  /**
   * Developer-defined information related to a player. Amazon GameLift Servers does not use this
   * data, so it can be formatted as needed for use in the game.
   */
  playerData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const desiredPlayerSessionSchema: Schema<DesiredPlayerSession> = s.object<DesiredPlayerSession>(
  {
    playerId: s.optional(s.string()),
    playerData: s.optional(s.string()),
    _keysMap: {
      playerId: "PlayerId",
      playerData: "PlayerData",
    },
  },
  { additionalProperties: s.json() },
);
