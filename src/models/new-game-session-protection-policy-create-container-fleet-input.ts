import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines whether Amazon GameLift Servers can shut down game sessions on the fleet that are
 * actively running and hosting players. Amazon GameLift Servers might prompt an instance shutdown
 * when scaling down fleet capacity or when retiring unhealthy instances. You can also set game
 * session protection for individual game sessions using UpdateGameSession. NoProtection -- Game
 * sessions can be shut down during active gameplay. FullProtection -- Game sessions in ACTIVE
 * status can't be shut down. By default, this property is set to NoProtection.
 */
export const NewGameSessionProtectionPolicyCreateContainerFleetInput = {
  NoProtection: "NoProtection",
  FullProtection: "FullProtection",
} as const;
export type NewGameSessionProtectionPolicyCreateContainerFleetInput =
  | (typeof NewGameSessionProtectionPolicyCreateContainerFleetInput)[keyof typeof NewGameSessionProtectionPolicyCreateContainerFleetInput]
  | (string & {});

export const newGameSessionProtectionPolicyCreateContainerFleetInputSchema: EnumSchema<NewGameSessionProtectionPolicyCreateContainerFleetInput> =
  s.enumOf<NewGameSessionProtectionPolicyCreateContainerFleetInput>(
    NewGameSessionProtectionPolicyCreateContainerFleetInput,
  );
