import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of adjustment to make to a fleet's instance count: ChangeInCapacity -- add (or subtract)
 * the scaling adjustment value from the current instance count. Positive values scale up while
 * negative values scale down. ExactCapacity -- set the instance count to the scaling adjustment
 * value. PercentChangeInCapacity -- increase or reduce the current instance count by the scaling
 * adjustment, read as a percentage. Positive values scale up while negative values scale down; for
 * example, a value of "-10" scales the fleet down by 10%.
 */
export const ScalingAdjustmentTypePutScalingPolicyInput = {
  ChangeInCapacity: "ChangeInCapacity",
  ExactCapacity: "ExactCapacity",
  PercentChangeInCapacity: "PercentChangeInCapacity",
} as const;
export type ScalingAdjustmentTypePutScalingPolicyInput =
  | (typeof ScalingAdjustmentTypePutScalingPolicyInput)[keyof typeof ScalingAdjustmentTypePutScalingPolicyInput]
  | (string & {});

export const scalingAdjustmentTypePutScalingPolicyInputSchema: EnumSchema<ScalingAdjustmentTypePutScalingPolicyInput> =
  s.enumOf<ScalingAdjustmentTypePutScalingPolicyInput>(ScalingAdjustmentTypePutScalingPolicyInput);
