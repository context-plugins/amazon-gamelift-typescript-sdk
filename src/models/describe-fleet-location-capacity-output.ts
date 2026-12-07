import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetCapacitySchema, type FleetCapacity } from "./fleet-capacity.js";

export type DescribeFleetLocationCapacityOutput = {
  fleetCapacity?: FleetCapacity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetLocationCapacityOutputSchema: Schema<DescribeFleetLocationCapacityOutput> =
  s.object<DescribeFleetLocationCapacityOutput>(
    {
      fleetCapacity: s.optional(s.lazy(() => fleetCapacitySchema)),
      _keysMap: {
        fleetCapacity: "FleetCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
