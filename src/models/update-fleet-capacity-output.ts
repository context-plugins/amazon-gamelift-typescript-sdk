import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  managedCapacityConfigurationSchema,
  type ManagedCapacityConfiguration,
} from "./managed-capacity-configuration.js";

export type UpdateFleetCapacityOutput = {
  /** A unique identifier for the fleet that was updated. */
  fleetId?: string;
  /**
   * The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift Servers fleet resource and
   * uniquely identifies it. ARNs are unique across all Regions. Format is
   * arn:aws:gamelift:::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912.
   */
  fleetArn?: string;
  /**
   * The remote location being updated, expressed as an Amazon Web Services Region code, such as
   * us-west-2.
   */
  location?: string;
  managedCapacityConfiguration?: ManagedCapacityConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateFleetCapacityOutputSchema: Schema<UpdateFleetCapacityOutput> =
  s.object<UpdateFleetCapacityOutput>(
    {
      fleetId: s.optional(s.string()),
      fleetArn: s.optional(s.string()),
      location: s.optional(s.string()),
      managedCapacityConfiguration: s.optional(s.lazy(() => managedCapacityConfigurationSchema)),
      _keysMap: {
        fleetId: "FleetId",
        fleetArn: "FleetArn",
        location: "Location",
        managedCapacityConfiguration: "ManagedCapacityConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
