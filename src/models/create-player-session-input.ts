import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePlayerSessionInput = {
  /**
   * An identifier for the game session that is unique across all regions to add a player to. The
   * value is always a full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId: string;
  /** A unique identifier for a player. Player IDs are developer-defined. */
  playerId: string;
  /**
   * Developer-defined information related to a player. Amazon GameLift Servers does not use this
   * data, so it can be formatted as needed for use in the game.
   */
  playerData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPlayerSessionInputSchema: Schema<CreatePlayerSessionInput> =
  s.object<CreatePlayerSessionInput>(
    {
      gameSessionId: s.string(),
      playerId: s.string(),
      playerData: s.optional(s.string()),
      _keysMap: {
        gameSessionId: "GameSessionId",
        playerId: "PlayerId",
        playerData: "PlayerData",
      },
    },
    { additionalProperties: s.json() },
  );
