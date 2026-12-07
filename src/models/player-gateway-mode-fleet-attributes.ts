import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether player gateway is enabled for this fleet. Player gateway provides benefits such
 * as DDoS protection with negligible impact to latency. If ENABLED or REQUIRED, game clients can
 * use player gateway to connect with the game server. If DISABLED, game clients cannot use player
 * gateway. Instead, they have to directly connect to the game server.
 */
export const PlayerGatewayModeFleetAttributes = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  Required: "REQUIRED",
} as const;
export type PlayerGatewayModeFleetAttributes =
  | (typeof PlayerGatewayModeFleetAttributes)[keyof typeof PlayerGatewayModeFleetAttributes]
  | (string & {});

export const playerGatewayModeFleetAttributesSchema: EnumSchema<PlayerGatewayModeFleetAttributes> =
  s.enumOf<PlayerGatewayModeFleetAttributes>(PlayerGatewayModeFleetAttributes);
