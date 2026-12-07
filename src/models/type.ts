import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of routing strategy for the alias. Possible routing types include the following: SIMPLE
 * - The alias resolves to one specific fleet. Use this type when routing to active fleets. TERMINAL
 * - The alias does not resolve to a fleet but instead can be used to display a message to the user.
 * A terminal alias throws a TerminalRoutingStrategyException with the message embedded.
 */
export const Type = {
  Simple: "SIMPLE",
  Terminal: "TERMINAL",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
