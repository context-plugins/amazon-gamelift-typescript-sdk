import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePlayerSessionsInput = {
  /**
   * An identifier for the game session that is unique across all regions to retrieve player
   * sessions for. The value is always a full ARN in the following format: For Home Region game
   * session - arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId?: string;
  /** A unique identifier for a player to retrieve player sessions for. */
  playerId?: string;
  /** A unique identifier for a player session to retrieve. */
  playerSessionId?: string;
  /**
   * Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is
   * provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect
   * on the response. Possible player session statuses include the following: RESERVED -- The player
   * session request has been received, but the player has not yet connected to the server process
   * and/or been validated. ACTIVE -- The player has been validated by the server process and is
   * currently connected. COMPLETED -- The player connection has been dropped. TIMEDOUT -- A player
   * session request was received, but th
   */
  playerSessionStatusFilter?: string;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages. If a player session ID is specified, this parameter is ignored.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value. If a player session ID is specified, this parameter is ignored.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePlayerSessionsInputSchema: Schema<DescribePlayerSessionsInput> =
  s.object<DescribePlayerSessionsInput>(
    {
      gameSessionId: s.optional(s.string()),
      playerId: s.optional(s.string()),
      playerSessionId: s.optional(s.string()),
      playerSessionStatusFilter: s.optional(s.string()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        gameSessionId: "GameSessionId",
        playerId: "PlayerId",
        playerSessionId: "PlayerSessionId",
        playerSessionStatusFilter: "PlayerSessionStatusFilter",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
