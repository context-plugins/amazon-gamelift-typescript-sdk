import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcTransitConfigurationSchema, type VpcTransitConfiguration } from "./vpc-transit-configuration.js";

export type GameliftstreamsLocationConfiguration = {
  /**
   * A location's name. For example, us-east-1. For a complete list of locations that Amazon
   * GameLift Streams supports, refer to Regions, quotas, and limitations in the Amazon GameLift
   * Streams Developer Guide.
   */
  locationName: string;
  /**
   * This setting, if non-zero, indicates minimum streaming capacity which is allocated to you and
   * is never released back to the service. You pay for this base level of capacity at all times,
   * whether used or idle.
   */
  alwaysOnCapacity?: number;
  /**
   * This field is deprecated. Use MaximumCapacity instead. This parameter cannot be used with
   * MaximumCapacity or TargetIdleCapacity in the same location configuration. The streaming
   * capacity that Amazon GameLift Streams can allocate in response to stream requests, and then
   * de-allocate when the session has terminated. This offers a cost control measure at the expense
   * of a greater startup time (typically under 5 minutes). Default is 0 when creating a stream
   * group or adding a location.
   */
  onDemandCapacity?: number;
  /**
   * This indicates idle capacity which the service pre-allocates and holds for you in anticipation
   * of future activity. This helps to insulate your users from capacity-allocation delays. You pay
   * for capacity which is held in this intentional idle state.
   */
  targetIdleCapacity?: number;
  /**
   * This indicates the maximum capacity that the service can allocate for you. Newly created
   * streams may take a few minutes to start. Capacity is released back to the service when idle.
   * You pay for capacity that is allocated to you until it is released.
   */
  maximumCapacity?: number;
  vpcTransitConfiguration?: VpcTransitConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gameliftstreamsLocationConfigurationSchema: Schema<GameliftstreamsLocationConfiguration> =
  s.object<GameliftstreamsLocationConfiguration>(
    {
      locationName: s.string(),
      alwaysOnCapacity: s.optional(s.int()),
      onDemandCapacity: s.optional(s.int()),
      targetIdleCapacity: s.optional(s.int()),
      maximumCapacity: s.optional(s.int()),
      vpcTransitConfiguration: s.optional(s.lazy(() => vpcTransitConfigurationSchema)),
      _keysMap: {
        locationName: "LocationName",
        alwaysOnCapacity: "AlwaysOnCapacity",
        onDemandCapacity: "OnDemandCapacity",
        targetIdleCapacity: "TargetIdleCapacity",
        maximumCapacity: "MaximumCapacity",
        vpcTransitConfiguration: "VpcTransitConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
