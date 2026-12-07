import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteScalingPolicyInput = {
  /**
   * A descriptive label that is associated with a fleet's scaling policy. Policy names do not need
   * to be unique.
   */
  name: string;
  /**
   * A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.
   */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteScalingPolicyInputSchema: Schema<DeleteScalingPolicyInput> =
  s.object<DeleteScalingPolicyInput>(
    {
      name: s.string(),
      fleetId: s.string(),
      _keysMap: {
        name: "Name",
        fleetId: "FleetId",
      },
    },
    { additionalProperties: s.json() },
  );
