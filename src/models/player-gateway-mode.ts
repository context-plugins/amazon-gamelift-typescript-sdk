import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures player gateway for your fleet. Player gateway provides benefits such as DDoS
 * protection by rate limiting and validating traffic before it reaches game servers, hiding game
 * server IP addresses from players, and providing updated endpoints when relay endpoints become
 * unhealthy. Note, player gateway is only available for fleets using server SDK 5.x or later game
 * server builds. How it works: When enabled, game clients connect to relay endpoints instead of to
 * your game servers. Player gateway validates player gateway tokens and routes traffic to the
 * appropriate game server. Your game bac
 */
export const PlayerGatewayMode = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  Required: "REQUIRED",
} as const;
export type PlayerGatewayMode = (typeof PlayerGatewayMode)[keyof typeof PlayerGatewayMode] | (string & {});

export const playerGatewayModeSchema: EnumSchema<PlayerGatewayMode> =
  s.enumOf<PlayerGatewayMode>(PlayerGatewayMode);
