import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingStrategyTypeSchema, type RoutingStrategyType } from "./routing-strategy-type.js";

export type ListAliasesInput = {
  /**
   * The routing type to filter results on. Use this parameter to retrieve only aliases with a
   * certain routing type. To retrieve all aliases, leave this parameter empty. Possible routing
   * types include the following: SIMPLE -- The alias resolves to one specific fleet. Use this type
   * when routing to active fleets. TERMINAL -- The alias does not resolve to a fleet but instead
   * can be used to display a message to the user. A terminal alias throws a
   * TerminalRoutingStrategyException with the RoutingStrategy message embedded.
   */
  routingStrategyType?: RoutingStrategyType;
  /** A descriptive label that is associated with an alias. Alias names do not need to be unique. */
  name?: string;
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

export const listAliasesInputSchema: Schema<ListAliasesInput> = s.object<ListAliasesInput>(
  {
    routingStrategyType: s.optional(s.lazy(() => routingStrategyTypeSchema)),
    name: s.optional(s.string()),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      routingStrategyType: "RoutingStrategyType",
      name: "Name",
      limit: "Limit",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
