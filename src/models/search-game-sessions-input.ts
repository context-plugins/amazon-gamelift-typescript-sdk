import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SearchGameSessionsInput = {
  /**
   * A unique identifier for the fleet to search for active game sessions. You can use either the
   * fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.
   */
  fleetId?: string;
  /**
   * A unique identifier for the alias associated with the fleet to search for active game sessions.
   * You can use either the alias ID or ARN value. Each request must reference either a fleet ID or
   * alias ID, but not both.
   */
  aliasId?: string;
  /**
   * A fleet location to search for game sessions. You can specify a fleet's home Region or a remote
   * location. Use the Amazon Web Services Region code format, such as us-west-2.
   */
  location?: string;
  /**
   * String containing the search criteria for the session search. If no filter expression is
   * included, the request returns results for all game sessions in the fleet that are in ACTIVE
   * status. A filter expression can contain one or multiple conditions. Each condition consists of
   * the following: Operand -- Name of a game session attribute. Valid values are gameSessionName,
   * gameSessionId, gameSessionProperties, maximumSessions, creationTimeMillis, playerSessionCount,
   * hasAvailablePlayerSessions. Comparator -- Valid comparators are: =, <>, , >, , >=. Value --
   * Value to be searched for. Values may be num
   */
  filterExpression?: string;
  /**
   * Instructions on how to sort the search results. If no sort expression is included, the request
   * returns results in random order. A sort expression consists of the following elements: Operand
   * -- Name of a game session attribute. Valid values are gameSessionName, gameSessionId,
   * gameSessionProperties, maximumSessions, creationTimeMillis, playerSessionCount,
   * hasAvailablePlayerSessions. Order -- Valid sort orders are ASC (ascending) and DESC
   * (descending). For example, this sort expression returns the oldest active sessions first:
   * "SortExpression": "creationTimeMillis ASC". Results with a null value
   */
  sortExpression?: string;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages. The maximum number of results returned is 20, even if this value is
   * not set or is set higher than 20.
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

export const searchGameSessionsInputSchema: Schema<SearchGameSessionsInput> =
  s.object<SearchGameSessionsInput>(
    {
      fleetId: s.optional(s.string()),
      aliasId: s.optional(s.string()),
      location: s.optional(s.string()),
      filterExpression: s.optional(s.string()),
      sortExpression: s.optional(s.string()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        aliasId: "AliasId",
        location: "Location",
        filterExpression: "FilterExpression",
        sortExpression: "SortExpression",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
