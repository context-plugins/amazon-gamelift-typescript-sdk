import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scalingPolicySchema, type ScalingPolicy } from "./scaling-policy.js";

export type DescribeScalingPoliciesOutput = {
  /** A collection of objects containing the scaling policies matching the request. */
  scalingPolicies?: ScalingPolicy[];
  /**
   * A token that indicates where to resume retrieving results on the next call to this operation.
   * If no token is returned, these results represent the end of the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeScalingPoliciesOutputSchema: Schema<DescribeScalingPoliciesOutput> =
  s.object<DescribeScalingPoliciesOutput>(
    {
      scalingPolicies: s.optional(s.array(s.lazy(() => scalingPolicySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        scalingPolicies: "ScalingPolicies",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
