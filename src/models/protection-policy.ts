import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of protection for the game session. NoProtection -- The game session can be
 * terminated during a scale-down event. FullProtection -- If the game session is in an ACTIVE
 * status, it cannot be terminated during a scale-down event.
 */
export const ProtectionPolicy = {
  NoProtection: "NoProtection",
  FullProtection: "FullProtection",
} as const;
export type ProtectionPolicy = (typeof ProtectionPolicy)[keyof typeof ProtectionPolicy] | (string & {});

export const protectionPolicySchema: EnumSchema<ProtectionPolicy> =
  s.enumOf<ProtectionPolicy>(ProtectionPolicy);
