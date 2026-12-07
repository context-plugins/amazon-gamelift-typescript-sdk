import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteScalingPolicy = {
  GameLiftDeleteScalingPolicy: "GameLift.DeleteScalingPolicy",
} as const;
export type XAmzTargetDeleteScalingPolicy =
  | (typeof XAmzTargetDeleteScalingPolicy)[keyof typeof XAmzTargetDeleteScalingPolicy]
  | (string & {});

export const xAmzTargetDeleteScalingPolicySchema: EnumSchema<XAmzTargetDeleteScalingPolicy> =
  s.enumOf<XAmzTargetDeleteScalingPolicy>(XAmzTargetDeleteScalingPolicy);
