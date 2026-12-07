import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetAttributesSchema, type FleetAttributes } from "./fleet-attributes.js";

export type DescribeFleetAttributesOutput = {
  /**
   * A collection of objects containing attribute metadata for each requested fleet ID. Attribute
   * objects are returned only for fleets that currently exist.
   */
  fleetAttributes?: FleetAttributes[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetAttributesOutputSchema: Schema<DescribeFleetAttributesOutput> =
  s.object<DescribeFleetAttributesOutput>(
    {
      fleetAttributes: s.optional(s.array(s.lazy(() => fleetAttributesSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetAttributes: "FleetAttributes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
