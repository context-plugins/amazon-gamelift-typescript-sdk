import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeScript = {
  GameLiftDescribeScript: "GameLift.DescribeScript",
} as const;
export type XAmzTargetDescribeScript =
  | (typeof XAmzTargetDescribeScript)[keyof typeof XAmzTargetDescribeScript]
  | (string & {});

export const xAmzTargetDescribeScriptSchema: EnumSchema<XAmzTargetDescribeScript> =
  s.enumOf<XAmzTargetDescribeScript>(XAmzTargetDescribeScript);
