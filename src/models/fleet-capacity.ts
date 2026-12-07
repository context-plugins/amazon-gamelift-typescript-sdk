import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2InstanceCountsSchema, type Ec2InstanceCounts } from "./ec2-instance-counts.js";
import {
  gameServerContainerGroupCountsSchema,
  type GameServerContainerGroupCounts,
} from "./game-server-container-group-counts.js";
import {
  instanceTypeFleetCapacitySchema,
  type InstanceTypeFleetCapacity,
} from "./instance-type-fleet-capacity.js";
import {
  managedCapacityConfigurationSchema,
  type ManagedCapacityConfiguration,
} from "./managed-capacity-configuration.js";

export type FleetCapacity = {
  /** A unique identifier for the fleet associated with the location. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /**
   * The Amazon EC2 instance type that is used for instances in a fleet. Instance type determines
   * the computing resources in use, including CPU, memory, storage, and networking capacity. See
   * Amazon Elastic Compute Cloud Instance Types for detailed descriptions.
   */
  instanceType?: InstanceTypeFleetCapacity;
  instanceCounts?: Ec2InstanceCounts;
  /**
   * The fleet location for the instance count information, expressed as an Amazon Web Services
   * Region code, such as us-west-2.
   */
  location?: string;
  gameServerContainerGroupCounts?: GameServerContainerGroupCounts;
  managedCapacityConfiguration?: ManagedCapacityConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetCapacitySchema: Schema<FleetCapacity> = s.object<FleetCapacity>(
  {
    fleetId: s.optional(s.string()),
    fleetArn: s.optional(s.string()),
    instanceType: s.optional(s.lazy(() => instanceTypeFleetCapacitySchema)),
    instanceCounts: s.optional(s.lazy(() => ec2InstanceCountsSchema)),
    location: s.optional(s.string()),
    gameServerContainerGroupCounts: s.optional(s.lazy(() => gameServerContainerGroupCountsSchema)),
    managedCapacityConfiguration: s.optional(s.lazy(() => managedCapacityConfigurationSchema)),
    _keysMap: {
      fleetId: "FleetId",
      fleetArn: "FleetArn",
      instanceType: "InstanceType",
      instanceCounts: "InstanceCounts",
      location: "Location",
      gameServerContainerGroupCounts: "GameServerContainerGroupCounts",
      managedCapacityConfiguration: "ManagedCapacityConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
