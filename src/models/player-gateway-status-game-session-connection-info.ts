import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of player gateway for the game session. Note, even if a fleet has
 * PlayerGatewayMode configured as ENABLED, player gateway might not be available in a specific
 * location. For more information about locations where player gateway is supported, see supported
 * locations. Possible values include: ENABLED -- Player gateway is available for this game session.
 * DISABLED -- Player gateway is not available for this game session.
 */
export const PlayerGatewayStatusGameSessionConnectionInfo = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type PlayerGatewayStatusGameSessionConnectionInfo =
  | (typeof PlayerGatewayStatusGameSessionConnectionInfo)[keyof typeof PlayerGatewayStatusGameSessionConnectionInfo]
  | (string & {});

export const playerGatewayStatusGameSessionConnectionInfoSchema: EnumSchema<PlayerGatewayStatusGameSessionConnectionInfo> =
  s.enumOf<PlayerGatewayStatusGameSessionConnectionInfo>(PlayerGatewayStatusGameSessionConnectionInfo);
