import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Game session protection policy to apply to this game session only. NoProtection -- The game
 * session can be terminated during a scale-down event. FullProtection -- If the game session is in
 * an ACTIVE status, it cannot be terminated during a scale-down event.
 */
export const ProtectionPolicyUpdateGameSessionInput = {
  NoProtection: "NoProtection",
  FullProtection: "FullProtection",
} as const;
export type ProtectionPolicyUpdateGameSessionInput =
  | (typeof ProtectionPolicyUpdateGameSessionInput)[keyof typeof ProtectionPolicyUpdateGameSessionInput]
  | (string & {});

export const protectionPolicyUpdateGameSessionInputSchema: EnumSchema<ProtectionPolicyUpdateGameSessionInput> =
  s.enumOf<ProtectionPolicyUpdateGameSessionInput>(ProtectionPolicyUpdateGameSessionInput);
