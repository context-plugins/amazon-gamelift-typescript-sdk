import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetUtilizationSchema, type FleetUtilization } from "./fleet-utilization.js";

export type DescribeFleetLocationUtilizationOutput = {
  fleetUtilization?: FleetUtilization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetLocationUtilizationOutputSchema: Schema<DescribeFleetLocationUtilizationOutput> =
  s.object<DescribeFleetLocationUtilizationOutput>(
    {
      fleetUtilization: s.optional(s.lazy(() => fleetUtilizationSchema)),
      _keysMap: {
        fleetUtilization: "FleetUtilization",
      },
    },
    { additionalProperties: s.json() },
  );
