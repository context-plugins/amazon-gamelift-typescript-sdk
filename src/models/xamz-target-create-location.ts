import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateLocation = {
  GameLiftCreateLocation: "GameLift.CreateLocation",
} as const;
export type XAmzTargetCreateLocation =
  | (typeof XAmzTargetCreateLocation)[keyof typeof XAmzTargetCreateLocation]
  | (string & {});

export const xAmzTargetCreateLocationSchema: EnumSchema<XAmzTargetCreateLocation> =
  s.enumOf<XAmzTargetCreateLocation>(XAmzTargetCreateLocation);
