import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { playerConnectionDetailSchema, type PlayerConnectionDetail } from "./player-connection-detail.js";

export type GetPlayerConnectionDetailsOutput = {
  /**
   * An identifier for the game session that is unique across all regions for which the player
   * connection details were retrieved. The value is always a full ARN in the following format: For
   * Home Region game session - arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId?: string;
  /** A collection of player connection detail objects, one for each requested player. */
  playerConnectionDetails?: PlayerConnectionDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPlayerConnectionDetailsOutputSchema: Schema<GetPlayerConnectionDetailsOutput> =
  s.object<GetPlayerConnectionDetailsOutput>(
    {
      gameSessionId: s.optional(s.string()),
      playerConnectionDetails: s.optional(s.array(s.lazy(() => playerConnectionDetailSchema))),
      _keysMap: {
        gameSessionId: "GameSessionId",
        playerConnectionDetails: "PlayerConnectionDetails",
      },
    },
    { additionalProperties: s.json() },
  );
