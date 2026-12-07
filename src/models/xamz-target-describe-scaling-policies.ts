import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeScalingPolicies = {
  GameLiftDescribeScalingPolicies: "GameLift.DescribeScalingPolicies",
} as const;
export type XAmzTargetDescribeScalingPolicies =
  | (typeof XAmzTargetDescribeScalingPolicies)[keyof typeof XAmzTargetDescribeScalingPolicies]
  | (string & {});

export const xAmzTargetDescribeScalingPoliciesSchema: EnumSchema<XAmzTargetDescribeScalingPolicies> =
  s.enumOf<XAmzTargetDescribeScalingPolicies>(XAmzTargetDescribeScalingPolicies);
