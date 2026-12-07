import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetUtilization = {
  /** A unique identifier for the fleet associated with the location. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /**
   * The number of server processes in ACTIVE status that are currently running across all instances
   * in the fleet location.
   */
  activeServerProcessCount?: number;
  /**
   * The number of active game sessions that are currently being hosted across all instances in the
   * fleet location.
   */
  activeGameSessionCount?: number;
  /**
   * The number of active player sessions that are currently being hosted across all instances in
   * the fleet location.
   */
  currentPlayerSessionCount?: number;
  /**
   * The maximum number of players allowed across all game sessions that are currently being hosted
   * across all instances in the fleet location.
   */
  maximumPlayerSessionCount?: number;
  /**
   * The fleet location for the fleet utilization information, expressed as an Amazon Web Services
   * Region code, such as us-west-2.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetUtilizationSchema: Schema<FleetUtilization> = s.object<FleetUtilization>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    activeServerProcessCount: s.optional(s.int()),
    activeGameSessionCount: s.optional(s.int()),
    currentPlayerSessionCount: s.optional(s.int()),
    maximumPlayerSessionCount: s.optional(s.int()),
    location: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      activeServerProcessCount: "ActiveServerProcessCount",
      activeGameSessionCount: "ActiveGameSessionCount",
      currentPlayerSessionCount: "CurrentPlayerSessionCount",
      maximumPlayerSessionCount: "MaximumPlayerSessionCount",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
