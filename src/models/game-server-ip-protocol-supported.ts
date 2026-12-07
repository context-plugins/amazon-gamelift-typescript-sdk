import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP protocol that your game servers support for player connections through player gateway. If
 * the value is set to IPv4, GameLift will install and execute a lightweight IP translation software
 * on fleet instances to receive and transform incoming IPv6 traffic to IPv4. If the value is set to
 * DUAL_STACK, the lightweight IP translation software will not be installed on fleet instances.
 * DUAL_STACK provides slightly better performance than IPv4.
 */
export const GameServerIpProtocolSupported = {
  IPv4: "IPv4",
  DualStack: "DUAL_STACK",
} as const;
export type GameServerIpProtocolSupported =
  | (typeof GameServerIpProtocolSupported)[keyof typeof GameServerIpProtocolSupported]
  | (string & {});

export const gameServerIpProtocolSupportedSchema: EnumSchema<GameServerIpProtocolSupported> =
  s.enumOf<GameServerIpProtocolSupported>(GameServerIpProtocolSupported);
