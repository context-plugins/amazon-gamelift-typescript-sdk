import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusFilterSchema, type StatusFilter } from "./status-filter.js";

export type DescribeScalingPoliciesInput = {
  /**
   * A unique identifier for the fleet for which to retrieve scaling policies. You can use either
   * the fleet ID or ARN value.
   */
  fleetId: string;
  /**
   * Scaling policy status to filter results on. A scaling policy is only in force when in an ACTIVE
   * status. ACTIVE -- The scaling policy is currently in force. UPDATEREQUESTED -- A request to
   * update the scaling policy has been received. UPDATING -- A change is being made to the scaling
   * policy. DELETEREQUESTED -- A request to delete the scaling policy has been received. DELETING
   * -- The scaling policy is being deleted. DELETED -- The scaling policy has been deleted. ERROR
   * -- An error occurred in creating the policy. It should be removed and recreated.
   */
  statusFilter?: StatusFilter;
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
   * The fleet location. If you don't specify this value, the response contains the scaling policies
   * of every location in the fleet.
   */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScalingPoliciesInputSchema: Schema<DescribeScalingPoliciesInput> =
  s.object<DescribeScalingPoliciesInput>(
    {
      fleetId: s.string(),
      statusFilter: s.optional(s.lazy(() => statusFilterSchema)),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      location: s.optional(s.string()),
      _keysMap: {
        fleetId: "FleetId",
        statusFilter: "StatusFilter",
        limit: "Limit",
        nextToken: "NextToken",
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
