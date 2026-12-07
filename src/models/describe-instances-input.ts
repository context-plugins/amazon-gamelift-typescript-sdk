import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeInstancesInput = {
  /**
   * A unique identifier for the fleet to retrieve instance information for. You can use either the
   * fleet ID or ARN value.
   */
  fleetId: string;
  /**
   * A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to
   * retrieve all instances in the fleet.
   */
  instanceId?: string;
  /**
   * The maximum number of results to return. Use this parameter with NextToken to get results as a
   * set of sequential pages.
   */
  limit?: number;
  /**
   * A token that indicates the start of the next sequential page of results. Use the token that is
   * returned with a previous call to this operation. To start at the beginning of the result set,
   * do not specify a value.
   */
  nextToken?: string;
  /**
   * The name of a location to retrieve instance information for, in the form of an Amazon Web
   * Services Region code such as us-west-2.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstancesInputSchema: Schema<DescribeInstancesInput> = s.object<DescribeInstancesInput>(
  {
    fleetId: s.string(),
    instanceId: s.optional(s.string()),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    location: s.optional(s.string()),
    _keysMap: {
      fleetId: "FleetId",
      instanceId: "InstanceId",
      limit: "Limit",
      nextToken: "NextToken",
      location: "Location",
    },
  },
  { additionalProperties: s.json() },
);
