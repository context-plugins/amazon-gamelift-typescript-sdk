import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Comparison operator to use when measuring the metric against the threshold value. */
export const ComparisonOperatorPutScalingPolicyInput = {
  GreaterThanOrEqualToThreshold: "GreaterThanOrEqualToThreshold",
  GreaterThanThreshold: "GreaterThanThreshold",
  LessThanThreshold: "LessThanThreshold",
  LessThanOrEqualToThreshold: "LessThanOrEqualToThreshold",
} as const;
export type ComparisonOperatorPutScalingPolicyInput =
  | (typeof ComparisonOperatorPutScalingPolicyInput)[keyof typeof ComparisonOperatorPutScalingPolicyInput]
  | (string & {});

export const comparisonOperatorPutScalingPolicyInputSchema: EnumSchema<ComparisonOperatorPutScalingPolicyInput> =
  s.enumOf<ComparisonOperatorPutScalingPolicyInput>(ComparisonOperatorPutScalingPolicyInput);
