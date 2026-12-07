import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetLocationAttributesInput = {
  /**
   * A unique identifier for the fleet to retrieve remote locations for. You can use either the
   * fleet ID or ARN value.
   */
  fleetId: string;
  /**
   * A list of fleet locations to retrieve information for. Specify locations in the form of an
   * Amazon Web Services Region code, such as us-west-2.
   */
  locations?: string[];
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages. This limit is not currently enforced.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetLocationAttributesInputSchema: Schema<DescribeFleetLocationAttributesInput> =
  s.object<DescribeFleetLocationAttributesInput>(
    {
      fleetId: s.string(),
      locations: s.optional(s.array(s.string())),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        locations: "Locations",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
