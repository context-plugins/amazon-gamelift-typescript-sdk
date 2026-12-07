import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLocation = {
  GameLiftDeleteLocation: "GameLift.DeleteLocation",
} as const;
export type XAmzTargetDeleteLocation =
  | (typeof XAmzTargetDeleteLocation)[keyof typeof XAmzTargetDeleteLocation]
  | (string & {});

export const xAmzTargetDeleteLocationSchema: EnumSchema<XAmzTargetDeleteLocation> =
  s.enumOf<XAmzTargetDeleteLocation>(XAmzTargetDeleteLocation);
