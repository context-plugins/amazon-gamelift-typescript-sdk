import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetUtilizationSchema, type FleetUtilization } from "./fleet-utilization.js";

export type DescribeFleetUtilizationOutput = {
  /**
   * A collection of objects containing utilization information for each requested fleet ID.
   * Utilization objects are returned only for fleets that currently exist.
   */
  fleetUtilization?: FleetUtilization[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetUtilizationOutputSchema: Schema<DescribeFleetUtilizationOutput> =
  s.object<DescribeFleetUtilizationOutput>(
    {
      fleetUtilization: s.optional(s.array(s.lazy(() => fleetUtilizationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetUtilization: "FleetUtilization",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
