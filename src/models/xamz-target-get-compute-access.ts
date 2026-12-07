import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetComputeAccess = {
  GameLiftGetComputeAccess: "GameLift.GetComputeAccess",
} as const;
export type XAmzTargetGetComputeAccess =
  | (typeof XAmzTargetGetComputeAccess)[keyof typeof XAmzTargetGetComputeAccess]
  | (string & {});

export const xAmzTargetGetComputeAccessSchema: EnumSchema<XAmzTargetGetComputeAccess> =
  s.enumOf<XAmzTargetGetComputeAccess>(XAmzTargetGetComputeAccess);
