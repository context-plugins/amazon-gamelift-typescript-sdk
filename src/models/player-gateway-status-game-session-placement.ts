import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of player gateway for the game session placement. Note, even if a fleet has
 * PlayerGatewayMode configured as ENABLED, player gateway might not be available in a specific
 * location. For more information about locations where player gateway is supported, see Amazon
 * GameLift Servers service locations. Possible values include: ENABLED -- Player gateway is
 * available for this game session placement. DISABLED -- Player gateway is not available for this
 * game session placement.
 */
export const PlayerGatewayStatusGameSessionPlacement = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type PlayerGatewayStatusGameSessionPlacement =
  | (typeof PlayerGatewayStatusGameSessionPlacement)[keyof typeof PlayerGatewayStatusGameSessionPlacement]
  | (string & {});

export const playerGatewayStatusGameSessionPlacementSchema: EnumSchema<PlayerGatewayStatusGameSessionPlacement> =
  s.enumOf<PlayerGatewayStatusGameSessionPlacement>(PlayerGatewayStatusGameSessionPlacement);
