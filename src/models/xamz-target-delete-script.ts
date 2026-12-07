import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteScript = {
  GameLiftDeleteScript: "GameLift.DeleteScript",
} as const;
export type XAmzTargetDeleteScript =
  | (typeof XAmzTargetDeleteScript)[keyof typeof XAmzTargetDeleteScript]
  | (string & {});

export const xAmzTargetDeleteScriptSchema: EnumSchema<XAmzTargetDeleteScript> =
  s.enumOf<XAmzTargetDeleteScript>(XAmzTargetDeleteScript);
