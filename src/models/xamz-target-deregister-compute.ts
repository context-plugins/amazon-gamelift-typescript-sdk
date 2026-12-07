import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeregisterCompute = {
  GameLiftDeregisterCompute: "GameLift.DeregisterCompute",
} as const;
export type XAmzTargetDeregisterCompute =
  | (typeof XAmzTargetDeregisterCompute)[keyof typeof XAmzTargetDeregisterCompute]
  | (string & {});

export const xAmzTargetDeregisterComputeSchema: EnumSchema<XAmzTargetDeregisterCompute> =
  s.enumOf<XAmzTargetDeregisterCompute>(XAmzTargetDeregisterCompute);
