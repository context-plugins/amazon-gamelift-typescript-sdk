import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRuntimeConfigurationInput = {
  /**
   * A unique identifier for the fleet to get the runtime configuration for. You can use either the
   * fleet ID or ARN value.
   */
  fleetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuntimeConfigurationInputSchema: Schema<DescribeRuntimeConfigurationInput> =
  s.object<DescribeRuntimeConfigurationInput>(
    {
      fleetId: s.string(),
      _keysMap: {
        fleetId: "FleetId",
      },
    },
    { additionalProperties: s.json() },
  );
