import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A policy that determines whether the game session is accepting new players. */
export const PlayerSessionCreationPolicyUpdateGameSessionInput = {
  AcceptAll: "ACCEPT_ALL",
  DenyAll: "DENY_ALL",
} as const;
export type PlayerSessionCreationPolicyUpdateGameSessionInput =
  | (typeof PlayerSessionCreationPolicyUpdateGameSessionInput)[keyof typeof PlayerSessionCreationPolicyUpdateGameSessionInput]
  | (string & {});

export const playerSessionCreationPolicyUpdateGameSessionInputSchema: EnumSchema<PlayerSessionCreationPolicyUpdateGameSessionInput> =
  s.enumOf<PlayerSessionCreationPolicyUpdateGameSessionInput>(
    PlayerSessionCreationPolicyUpdateGameSessionInput,
  );
