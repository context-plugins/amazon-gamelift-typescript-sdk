import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the game session is accepting new players. */
export const PlayerSessionCreationPolicy = {
  AcceptAll: "ACCEPT_ALL",
  DenyAll: "DENY_ALL",
} as const;
export type PlayerSessionCreationPolicy =
  | (typeof PlayerSessionCreationPolicy)[keyof typeof PlayerSessionCreationPolicy]
  | (string & {});

export const playerSessionCreationPolicySchema: EnumSchema<PlayerSessionCreationPolicy> =
  s.enumOf<PlayerSessionCreationPolicy>(PlayerSessionCreationPolicy);
