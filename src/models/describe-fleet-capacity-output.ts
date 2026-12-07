import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetCapacitySchema, type FleetCapacity } from "./fleet-capacity.js";

export type DescribeFleetCapacityOutput = {
  /**
   * A collection of objects that contains capacity information for each requested fleet ID.
   * Capacity objects are returned only for fleets that currently exist. Changes in desired instance
   * value can take up to 1 minute to be reflected.
   */
  fleetCapacity?: FleetCapacity[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetCapacityOutputSchema: Schema<DescribeFleetCapacityOutput> =
  s.object<DescribeFleetCapacityOutput>(
    {
      fleetCapacity: s.optional(s.array(s.lazy(() => fleetCapacitySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetCapacity: "FleetCapacity",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
