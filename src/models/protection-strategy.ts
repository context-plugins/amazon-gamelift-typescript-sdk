import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how fleet deployment activity affects active game sessions on the fleet. A protected
 * game session can't be terminated while it's active; a fleet sets the default protection for its
 * new game sessions with NewGameSessionProtectionPolicy. WITH_PROTECTION -- The deployment honors
 * game session protection, and delays actions that would interrupt a protected active game session
 * until the game session ends. IGNORE_PROTECTION -- The deployment replaces containers regardless
 * of game session activity, including active game sessions. This option is useful during
 * development and testing. This se
 */
export const ProtectionStrategy = {
  WithProtection: "WITH_PROTECTION",
  IgnoreProtection: "IGNORE_PROTECTION",
} as const;
export type ProtectionStrategy = (typeof ProtectionStrategy)[keyof typeof ProtectionStrategy] | (string & {});

export const protectionStrategySchema: EnumSchema<ProtectionStrategy> =
  s.enumOf<ProtectionStrategy>(ProtectionStrategy);
