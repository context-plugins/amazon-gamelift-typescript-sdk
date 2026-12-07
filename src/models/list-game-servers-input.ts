import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type ListGameServersInput = {
  /**
   * An identifier for the game server group to retrieve a list of game servers from. Use either the
   * name or ARN value.
   */
  gameServerGroupName: string;
  /**
   * Indicates how to sort the returned data based on game server registration timestamp. Use
   * ASCENDING to retrieve oldest game servers first, or use DESCENDING to retrieve newest game
   * servers first. If this parameter is left empty, game servers are returned in no particular
   * order.
   */
  sortOrder?: SortOrder;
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

export const listGameServersInputSchema: Schema<ListGameServersInput> = s.object<ListGameServersInput>(
  {
    gameServerGroupName: s.string(),
    sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      gameServerGroupName: "GameServerGroupName",
      sortOrder: "SortOrder",
      limit: "Limit",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
