import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInstanceAccess = {
  GameLiftGetInstanceAccess: "GameLift.GetInstanceAccess",
} as const;
export type XAmzTargetGetInstanceAccess =
  | (typeof XAmzTargetGetInstanceAccess)[keyof typeof XAmzTargetGetInstanceAccess]
  | (string & {});

export const xAmzTargetGetInstanceAccessSchema: EnumSchema<XAmzTargetGetInstanceAccess> =
  s.enumOf<XAmzTargetGetInstanceAccess>(XAmzTargetGetInstanceAccess);
