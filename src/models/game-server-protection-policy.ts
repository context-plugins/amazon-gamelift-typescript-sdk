import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A flag that indicates whether instances in the game server group are protected from early
 * termination. Unprotected instances that have active game servers running might be terminated
 * during a scale-down event, causing players to be dropped from the game. Protected instances
 * cannot be terminated while there are active game servers running except in the event of a forced
 * game server group deletion. An exception to this is with Spot Instances, which can be terminated
 * by Amazon Web Services regardless of protection status. This property is set to NO_PROTECTION by
 * default.
 */
export const GameServerProtectionPolicy = {
  NoProtection: "NO_PROTECTION",
  FullProtection: "FULL_PROTECTION",
} as const;
export type GameServerProtectionPolicy =
  | (typeof GameServerProtectionPolicy)[keyof typeof GameServerProtectionPolicy]
  | (string & {});

export const gameServerProtectionPolicySchema: EnumSchema<GameServerProtectionPolicy> =
  s.enumOf<GameServerProtectionPolicy>(GameServerProtectionPolicy);
