import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The routing type to filter results on. Use this parameter to retrieve only aliases with a certain
 * routing type. To retrieve all aliases, leave this parameter empty. Possible routing types include
 * the following: SIMPLE -- The alias resolves to one specific fleet. Use this type when routing to
 * active fleets. TERMINAL -- The alias does not resolve to a fleet but instead can be used to
 * display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with
 * the RoutingStrategy message embedded.
 */
export const RoutingStrategyType = {
  Simple: "SIMPLE",
  Terminal: "TERMINAL",
} as const;
export type RoutingStrategyType =
  | (typeof RoutingStrategyType)[keyof typeof RoutingStrategyType]
  | (string & {});

export const routingStrategyTypeSchema: EnumSchema<RoutingStrategyType> =
  s.enumOf<RoutingStrategyType>(RoutingStrategyType);
