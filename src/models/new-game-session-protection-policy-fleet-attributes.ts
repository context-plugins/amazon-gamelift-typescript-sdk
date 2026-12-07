import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of game session protection to set on all new instances that are started in the fleet.
 * This attribute is used with fleets where ComputeType is EC2. NoProtection -- The game session can
 * be terminated during a scale-down event. FullProtection -- If the game session is in an ACTIVE
 * status, it cannot be terminated during a scale-down event.
 */
export const NewGameSessionProtectionPolicyFleetAttributes = {
  NoProtection: "NoProtection",
  FullProtection: "FullProtection",
} as const;
export type NewGameSessionProtectionPolicyFleetAttributes =
  | (typeof NewGameSessionProtectionPolicyFleetAttributes)[keyof typeof NewGameSessionProtectionPolicyFleetAttributes]
  | (string & {});

export const newGameSessionProtectionPolicyFleetAttributesSchema: EnumSchema<NewGameSessionProtectionPolicyFleetAttributes> =
  s.enumOf<NewGameSessionProtectionPolicyFleetAttributes>(NewGameSessionProtectionPolicyFleetAttributes);
