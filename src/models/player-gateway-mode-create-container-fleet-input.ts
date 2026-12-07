import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Configures player gateway for your fleet. Player gateway provides benefits such as DDoS
 * protection by rate limiting and validating traffic before it reaches game servers, hiding game
 * server IP addresses from players, and providing updated endpoints when relay endpoints become
 * unhealthy. How it works: When enabled, game clients connect to relay endpoints instead of to your
 * game servers. Player gateway validates player gateway tokens and routes traffic to the
 * appropriate game server. Your game backend calls GetPlayerConnectionDetails to retrieve relay
 * endpoints and player gateway tokens for your
 */
export const PlayerGatewayModeCreateContainerFleetInput = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
  Required: "REQUIRED",
} as const;
export type PlayerGatewayModeCreateContainerFleetInput =
  | (typeof PlayerGatewayModeCreateContainerFleetInput)[keyof typeof PlayerGatewayModeCreateContainerFleetInput]
  | (string & {});

export const playerGatewayModeCreateContainerFleetInputSchema: EnumSchema<PlayerGatewayModeCreateContainerFleetInput> =
  s.enumOf<PlayerGatewayModeCreateContainerFleetInput>(PlayerGatewayModeCreateContainerFleetInput);
