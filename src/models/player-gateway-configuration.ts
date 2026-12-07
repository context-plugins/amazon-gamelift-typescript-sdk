import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  gameServerIpProtocolSupportedSchema,
  type GameServerIpProtocolSupported,
} from "./game-server-ip-protocol-supported.js";

export type PlayerGatewayConfiguration = {
  /**
   * The IP protocol that your game servers support for player connections through player gateway.
   * If the value is set to IPv4, GameLift will install and execute a lightweight IP translation
   * software on fleet instances to receive and transform incoming IPv6 traffic to IPv4. If the
   * value is set to DUAL_STACK, the lightweight IP translation software will not be installed on
   * fleet instances. DUAL_STACK provides slightly better performance than IPv4.
   */
  gameServerIpProtocolSupported?: GameServerIpProtocolSupported;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playerGatewayConfigurationSchema: Schema<PlayerGatewayConfiguration> =
  s.object<PlayerGatewayConfiguration>(
    {
      gameServerIpProtocolSupported: s.optional(s.lazy(() => gameServerIpProtocolSupportedSchema)),
      _keysMap: {
        gameServerIpProtocolSupported: "GameServerIpProtocolSupported",
      },
    },
    { additionalProperties: s.json() },
  );
