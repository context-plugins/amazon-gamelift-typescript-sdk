import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The game session protection policy to apply to all new game sessions that are started in this
 * fleet. Game sessions that already exist are not affected.
 */
export const NewGameSessionProtectionPolicyUpdateContainerFleetInput = {
  NoProtection: "NoProtection",
  FullProtection: "FullProtection",
} as const;
export type NewGameSessionProtectionPolicyUpdateContainerFleetInput =
  | (typeof NewGameSessionProtectionPolicyUpdateContainerFleetInput)[keyof typeof NewGameSessionProtectionPolicyUpdateContainerFleetInput]
  | (string & {});

export const newGameSessionProtectionPolicyUpdateContainerFleetInputSchema: EnumSchema<NewGameSessionProtectionPolicyUpdateContainerFleetInput> =
  s.enumOf<NewGameSessionProtectionPolicyUpdateContainerFleetInput>(
    NewGameSessionProtectionPolicyUpdateContainerFleetInput,
  );
