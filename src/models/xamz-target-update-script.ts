import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateScript = {
  GameLiftUpdateScript: "GameLift.UpdateScript",
} as const;
export type XAmzTargetUpdateScript =
  | (typeof XAmzTargetUpdateScript)[keyof typeof XAmzTargetUpdateScript]
  | (string & {});

export const xAmzTargetUpdateScriptSchema: EnumSchema<XAmzTargetUpdateScript> =
  s.enumOf<XAmzTargetUpdateScript>(XAmzTargetUpdateScript);
