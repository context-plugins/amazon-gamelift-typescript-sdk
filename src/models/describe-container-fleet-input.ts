import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeContainerFleetInput = {
  /**
   * A unique identifier for the container fleet to retrieve. You can use either the fleet ID or ARN
   * value.
   */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContainerFleetInputSchema: Schema<DescribeContainerFleetInput> =
  s.object<DescribeContainerFleetInput>(
    {
      fleetId: s.string(),
      _keysMap: {
        fleetId: "FleetId",
      },
    },
    { additionalProperties: s.json() },
  );
