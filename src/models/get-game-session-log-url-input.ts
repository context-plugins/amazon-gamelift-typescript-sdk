import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetGameSessionLogUrlInput = {
  /**
   * An identifier for the game session that is unique across all regions to get logs for. The value
   * is always a full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGameSessionLogUrlInputSchema: Schema<GetGameSessionLogUrlInput> =
  s.object<GetGameSessionLogUrlInput>(
    {
      gameSessionId: s.string(),
      _keysMap: {
        gameSessionId: "GameSessionId",
      },
    },
    { additionalProperties: s.json() },
  );
