import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateScript = {
  GameLiftCreateScript: "GameLift.CreateScript",
} as const;
export type XAmzTargetCreateScript =
  | (typeof XAmzTargetCreateScript)[keyof typeof XAmzTargetCreateScript]
  | (string & {});

export const xAmzTargetCreateScriptSchema: EnumSchema<XAmzTargetCreateScript> =
  s.enumOf<XAmzTargetCreateScript>(XAmzTargetCreateScript);
