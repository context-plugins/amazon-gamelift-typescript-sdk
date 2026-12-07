import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetLocationUtilizationInput = {
  /**
   * A unique identifier for the fleet to request location utilization for. You can use either the
   * fleet ID or ARN value.
   */
  fleetId: string;
  /**
   * The fleet location to retrieve utilization information for. Specify a location in the form of
   * an Amazon Web Services Region code, such as us-west-2.
   */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetLocationUtilizationInputSchema: Schema<DescribeFleetLocationUtilizationInput> =
  s.object<DescribeFleetLocationUtilizationInput>(
    {
      fleetId: s.string(),
      location: s.string(),
      _keysMap: {
        fleetId: "FleetId",
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
