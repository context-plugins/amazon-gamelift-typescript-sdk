import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPlayerConnectionDetailsInput = {
  /**
   * An identifier for the game session that is unique across all regions for which to retrieve
   * player connection details. The value is always a full ARN in the following format: For Home
   * Region game session - arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId: string;
  /**
   * List of unique identifiers for players. Connection details are returned for each player in this
   * list.
   */
  playerIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPlayerConnectionDetailsInputSchema: Schema<GetPlayerConnectionDetailsInput> =
  s.object<GetPlayerConnectionDetailsInput>(
    {
      gameSessionId: s.string(),
      playerIds: s.array(s.string()),
      _keysMap: {
        gameSessionId: "GameSessionId",
        playerIds: "PlayerIds",
      },
    },
    { additionalProperties: s.json() },
  );
