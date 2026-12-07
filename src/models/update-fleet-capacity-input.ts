import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedCapacityConfigurationSchema,
  type ManagedCapacityConfiguration,
} from "./managed-capacity-configuration.js";

export type UpdateFleetCapacityInput = {
  /**
   * A unique identifier for the fleet to update capacity settings for. You can use either the fleet
   * ID or ARN value.
   */
  fleetId: string;
  /**
   * The number of Amazon EC2 instances you want to maintain in the specified fleet location. This
   * value must fall between the minimum and maximum size limits. Changes in desired instance value
   * can take up to 1 minute to be reflected when viewing the fleet's capacity settings.
   */
  desiredInstances?: number;
  /**
   * The minimum number of instances that are allowed in the specified fleet location. If this
   * parameter is not set, the default is 0. This parameter cannot be set when using a
   * ManagedCapacityConfiguration where ZeroCapacityStrategy has a value of SCALE_TO_AND_FROM_ZERO.
   */
  minSize?: number;
  /**
   * The maximum number of instances that are allowed in the specified fleet location. If this
   * parameter is not set, the default is 1.
   */
  maxSize?: number;
  /**
   * The name of a remote location to update fleet capacity settings for, in the form of an Amazon
   * Web Services Region code such as us-west-2.
   */
  location?: string;
  managedCapacityConfiguration?: ManagedCapacityConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFleetCapacityInputSchema: Schema<UpdateFleetCapacityInput> =
  s.object<UpdateFleetCapacityInput>(
    {
      fleetId: s.string(),
      desiredInstances: s.optional(s.int()),
      minSize: s.optional(s.int()),
      maxSize: s.optional(s.int()),
      location: s.optional(s.string()),
      managedCapacityConfiguration: s.optional(s.lazy(() => managedCapacityConfigurationSchema)),
      _keysMap: {
        fleetId: "FleetId",
        desiredInstances: "DesiredInstances",
        minSize: "MinSize",
        maxSize: "MaxSize",
        location: "Location",
        managedCapacityConfiguration: "ManagedCapacityConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
