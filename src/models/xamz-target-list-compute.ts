import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCompute = {
  GameLiftListCompute: "GameLift.ListCompute",
} as const;
export type XAmzTargetListCompute =
  | (typeof XAmzTargetListCompute)[keyof typeof XAmzTargetListCompute]
  | (string & {});

export const xAmzTargetListComputeSchema: EnumSchema<XAmzTargetListCompute> =
  s.enumOf<XAmzTargetListCompute>(XAmzTargetListCompute);
