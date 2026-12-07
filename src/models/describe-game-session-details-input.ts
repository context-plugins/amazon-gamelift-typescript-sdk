import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGameSessionDetailsInput = {
  /**
   * A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can
   * use either the fleet ID or ARN value.
   */
  fleetId?: string;
  /**
   * An identifier for the game session that is unique across all regions to retrieve. The value is
   * always a full ARN in the following format: For Home Region game session -
   * arn:aws:gamelift:::gamesession//. For Remote Location game session -
   * arn:aws:gamelift:::gamesession///.
   */
  gameSessionId?: string;
  /**
   * A unique identifier for the alias associated with the fleet to retrieve all game sessions for.
   * You can use either the alias ID or ARN value.
   */
  aliasId?: string;
  /**
   * A fleet location to get game session details for. You can specify a fleet's home Region or a
   * remote location. Use the Amazon Web Services Region code format, such as us-west-2.
   */
  location?: string;
  /**
   * Game session status to filter results on. Possible game session statuses include ACTIVE,
   * TERMINATED, ACTIVATING and TERMINATING (the last two are transitory).
   */
  statusFilter?: string;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGameSessionDetailsInputSchema: Schema<DescribeGameSessionDetailsInput> =
  s.object<DescribeGameSessionDetailsInput>(
    {
      fleetId: s.optional(s.string()),
      gameSessionId: s.optional(s.string()),
      aliasId: s.optional(s.string()),
      location: s.optional(s.string()),
      statusFilter: s.optional(s.string()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        gameSessionId: "GameSessionId",
        aliasId: "AliasId",
        location: "Location",
        statusFilter: "StatusFilter",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
