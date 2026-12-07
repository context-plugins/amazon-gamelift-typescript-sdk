import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of player gateway in this location for this container fleet. Note, even if a
 * container fleet has PlayerGatewayMode configured as ENABLED, player gateway might not be
 * available in a specific location. For more information about locations where player gateway is
 * supported, see Amazon GameLift Servers service locations. Possible values include: ENABLED --
 * Player gateway is available for this container fleet location. DISABLED -- Player gateway is not
 * available for this container fleet location.
 */
export const PlayerGatewayStatusAmazonGameLiftContainerFleetApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type PlayerGatewayStatusAmazonGameLiftContainerFleetApi =
  | (typeof PlayerGatewayStatusAmazonGameLiftContainerFleetApi)[keyof typeof PlayerGatewayStatusAmazonGameLiftContainerFleetApi]
  | (string & {});

export const playerGatewayStatusAmazonGameLiftContainerFleetApiSchema: EnumSchema<PlayerGatewayStatusAmazonGameLiftContainerFleetApi> =
  s.enumOf<PlayerGatewayStatusAmazonGameLiftContainerFleetApi>(
    PlayerGatewayStatusAmazonGameLiftContainerFleetApi,
  );
