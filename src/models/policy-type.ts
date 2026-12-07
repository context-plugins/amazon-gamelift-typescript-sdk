import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of scaling policy to create. For a target-based policy, set the parameter MetricName to
 * 'PercentAvailableGameSessions' and specify a TargetConfiguration. For a rule-based policy set the
 * following parameters: MetricName, ComparisonOperator, Threshold, EvaluationPeriods,
 * ScalingAdjustmentType, and ScalingAdjustment.
 */
export const PolicyType = {
  RuleBased: "RuleBased",
  TargetBased: "TargetBased",
} as const;
export type PolicyType = (typeof PolicyType)[keyof typeof PolicyType] | (string & {});

export const policyTypeSchema: EnumSchema<PolicyType> = s.enumOf<PolicyType>(PolicyType);
