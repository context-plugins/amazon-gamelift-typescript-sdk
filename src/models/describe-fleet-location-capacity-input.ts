import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetLocationCapacityInput = {
  /**
   * A unique identifier for the fleet to request location capacity for. You can use either the
   * fleet ID or ARN value.
   */
  fleetId: string;
  /**
   * The fleet location to retrieve capacity information for. Specify a location in the form of an
   * Amazon Web Services Region code, such as us-west-2.
   */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetLocationCapacityInputSchema: Schema<DescribeFleetLocationCapacityInput> =
  s.object<DescribeFleetLocationCapacityInput>(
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
