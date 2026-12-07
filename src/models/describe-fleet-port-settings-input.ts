import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetPortSettingsInput = {
  /**
   * A unique identifier for the fleet to retrieve port settings for. You can use either the fleet
   * ID or ARN value.
   */
  fleetId: string;
  /**
   * A remote location to check for status of port setting updates. Use the Amazon Web Services
   * Region code format, such as us-west-2.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetPortSettingsInputSchema: Schema<DescribeFleetPortSettingsInput> =
  s.object<DescribeFleetPortSettingsInput>(
    {
      fleetId: s.string(),
      location: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
