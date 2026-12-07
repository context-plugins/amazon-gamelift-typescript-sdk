import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The game session protection policy to apply to all new game sessions created in this fleet. Game
 * sessions that already exist are not affected. You can set protection for individual game sessions
 * using UpdateGameSession . NoProtection -- The game session can be terminated during a scale-down
 * event. FullProtection -- If the game session is in an ACTIVE status, it cannot be terminated
 * during a scale-down event.
 */
export const NewGameSessionProtectionPolicyUpdateFleetAttributesInput = {
  NoProtection: "NoProtection",
  FullProtection: "FullProtection",
} as const;
export type NewGameSessionProtectionPolicyUpdateFleetAttributesInput =
  | (typeof NewGameSessionProtectionPolicyUpdateFleetAttributesInput)[keyof typeof NewGameSessionProtectionPolicyUpdateFleetAttributesInput]
  | (string & {});

export const newGameSessionProtectionPolicyUpdateFleetAttributesInputSchema: EnumSchema<NewGameSessionProtectionPolicyUpdateFleetAttributesInput> =
  s.enumOf<NewGameSessionProtectionPolicyUpdateFleetAttributesInput>(
    NewGameSessionProtectionPolicyUpdateFleetAttributesInput,
  );
