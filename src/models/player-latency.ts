import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlayerLatency = {
  /** A unique identifier for a player associated with the latency data. */
  playerId?: string;
  /**
   * Name of the Region or custom location that is associated with the latency value. For Amazon
   * GameLift Servers Anywhere fleets, use the custom location name.
   */
  regionIdentifier?: string;
  /**
   * Amount of time that represents the time lag experienced by the player when connected to the
   * specified Region.
   */
  latencyInMilliseconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const playerLatencySchema: Schema<PlayerLatency> = s.object<PlayerLatency>(
  {
    playerId: s.optional(s.string()),
    regionIdentifier: s.optional(s.string()),
    latencyInMilliseconds: s.optional(s.float64()),
    _keysMap: {
      playerId: "PlayerId",
      regionIdentifier: "RegionIdentifier",
      latencyInMilliseconds: "LatencyInMilliseconds",
    },
  },
  { additionalProperties: s.json() },
);
