import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gameSessionSchema, type GameSession } from "./game-session.js";
import { protectionPolicySchema, type ProtectionPolicy } from "./protection-policy.js";

export type GameSessionDetail = {
  gameSession?: GameSession;
  /**
   * Current status of protection for the game session. NoProtection -- The game session can be
   * terminated during a scale-down event. FullProtection -- If the game session is in an ACTIVE
   * status, it cannot be terminated during a scale-down event.
   */
  protectionPolicy?: ProtectionPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameSessionDetailSchema: Schema<GameSessionDetail> = s.object<GameSessionDetail>(
  {
    gameSession: s.optional(s.lazy(() => gameSessionSchema)),
    protectionPolicy: s.optional(s.lazy(() => protectionPolicySchema)),
    _keysMap: {
      gameSession: "GameSession",
      protectionPolicy: "ProtectionPolicy",
    },
  },
  { additionalProperties: s.json() },
);
