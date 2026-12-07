import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterCompute = {
  GameLiftRegisterCompute: "GameLift.RegisterCompute",
} as const;
export type XAmzTargetRegisterCompute =
  | (typeof XAmzTargetRegisterCompute)[keyof typeof XAmzTargetRegisterCompute]
  | (string & {});

export const xAmzTargetRegisterComputeSchema: EnumSchema<XAmzTargetRegisterCompute> =
  s.enumOf<XAmzTargetRegisterCompute>(XAmzTargetRegisterCompute);
