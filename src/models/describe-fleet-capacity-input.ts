import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetCapacityInput = {
  /**
   * A unique identifier for the fleet to retrieve capacity information for. You can use either the
   * fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all
   * fleets.
   */
  fleetIds?: string[];
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages. This parameter is ignored when the request specifies one or a list of
   * fleet IDs.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value. This parameter is ignored when the request specifies one or a list of
   * fleet IDs.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetCapacityInputSchema: Schema<DescribeFleetCapacityInput> =
  s.object<DescribeFleetCapacityInput>(
    {
      fleetIds: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetIds: "FleetIds",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
