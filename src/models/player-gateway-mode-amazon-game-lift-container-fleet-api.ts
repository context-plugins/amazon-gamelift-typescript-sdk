import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether player gateway is enabled for this container fleet. Player gateway provides
 * benefits such as DDoS protection with negligible impact to latency. If ENABLED or REQUIRED, game
 * clients can use player gateway to connect with the game server. If DISABLED, game clients cannot
 * use player gateway. Instead, they have to directly connect to the game server.
 */
export const PlayerGatewayModeAmazonGameLiftContainerFleetApi = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  Required: "REQUIRED",
} as const;
export type PlayerGatewayModeAmazonGameLiftContainerFleetApi =
  | (typeof PlayerGatewayModeAmazonGameLiftContainerFleetApi)[keyof typeof PlayerGatewayModeAmazonGameLiftContainerFleetApi]
  | (string & {});

export const playerGatewayModeAmazonGameLiftContainerFleetApiSchema: EnumSchema<PlayerGatewayModeAmazonGameLiftContainerFleetApi> =
  s.enumOf<PlayerGatewayModeAmazonGameLiftContainerFleetApi>(
    PlayerGatewayModeAmazonGameLiftContainerFleetApi,
  );
