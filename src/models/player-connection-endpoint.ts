import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlayerConnectionEndpoint = {
  /**
   * IP address for connecting to the game session. When player gateway is enabled, this is a player
   * gateway IP address. When player gateway is disabled, this is the game server IP address.
   */
  ipAddress?: string;
  /**
   * Port number for connecting to the game session. When player gateway is enabled, this is a
   * player gateway port. When player gateway is disabled, this is the game server port.
   */
  port?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playerConnectionEndpointSchema: Schema<PlayerConnectionEndpoint> =
  s.object<PlayerConnectionEndpoint>(
    {
      ipAddress: s.optional(s.string()),
      port: s.optional(s.int()),
      _keysMap: {
        ipAddress: "IpAddress",
        port: "Port",
      },
    },
    { additionalProperties: s.json() },
  );
