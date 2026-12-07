import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePlayerSessionsInput = {
  /**
   * An identifier for the game session that is unique across all regions to add players to. The
   * value is always a full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId: string;
  /** List of unique identifiers for the players to be added. */
  playerIds: string[];
  /**
   * Map of string pairs, each specifying a player ID and a set of developer-defined information
   * related to the player. Amazon GameLift Servers does not use this data, so it can be formatted
   * as needed for use in the game. Any player data strings for player IDs that are not included in
   * the PlayerIds parameter are ignored.
   */
  playerDataMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPlayerSessionsInputSchema: Schema<CreatePlayerSessionsInput> =
  s.object<CreatePlayerSessionsInput>(
    {
      gameSessionId: s.string(),
      playerIds: s.array(s.string()),
      playerDataMap: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        gameSessionId: "GameSessionId",
        playerIds: "PlayerIds",
        playerDataMap: "PlayerDataMap",
      },
    },
    { additionalProperties: s.json() },
  );
