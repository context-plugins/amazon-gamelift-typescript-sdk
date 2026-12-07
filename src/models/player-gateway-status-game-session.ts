import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether player gateway is available for use for this game session. Note, even if a
 * fleet has PlayerGatewayMode configured as ENABLED, player gateway might not be available in a
 * specific location. For more information about locations where player gateway is supported, see
 * Amazon GameLift Servers service locations. Possible values include: ENABLED -- Player gateway is
 * available for routing player connections for this game session. DISABLED -- Player gateway is not
 * available for this game session.
 */
export const PlayerGatewayStatusGameSession = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type PlayerGatewayStatusGameSession =
  | (typeof PlayerGatewayStatusGameSession)[keyof typeof PlayerGatewayStatusGameSession]
  | (string & {});

export const playerGatewayStatusGameSessionSchema: EnumSchema<PlayerGatewayStatusGameSession> =
  s.enumOf<PlayerGatewayStatusGameSession>(PlayerGatewayStatusGameSession);
