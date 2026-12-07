import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type RoutingStrategy = {
  /**
   * The type of routing strategy for the alias. Possible routing types include the following:
   * SIMPLE - The alias resolves to one specific fleet. Use this type when routing to active fleets.
   * TERMINAL - The alias does not resolve to a fleet but instead can be used to display a message
   * to the user. A terminal alias throws a TerminalRoutingStrategyException with the message
   * embedded.
   */
  type?: Type;
  /**
   * A unique identifier for the fleet that the alias points to. This value is the fleet ID, not the
   * fleet ARN.
   */
  fleetId?: string;
  /** The message text to be used with a terminal routing strategy. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingStrategySchema: Schema<RoutingStrategy> = s.object<RoutingStrategy>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    fleetId: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      fleetId: "FleetId",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
