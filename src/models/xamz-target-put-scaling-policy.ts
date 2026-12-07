import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutScalingPolicy = {
  GameLiftPutScalingPolicy: "GameLift.PutScalingPolicy",
} as const;
export type XAmzTargetPutScalingPolicy =
  | (typeof XAmzTargetPutScalingPolicy)[keyof typeof XAmzTargetPutScalingPolicy]
  | (string & {});

export const xAmzTargetPutScalingPolicySchema: EnumSchema<XAmzTargetPutScalingPolicy> =
  s.enumOf<XAmzTargetPutScalingPolicy>(XAmzTargetPutScalingPolicy);
