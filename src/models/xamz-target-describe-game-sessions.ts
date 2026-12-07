import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGameSessions = {
  GameLiftDescribeGameSessions: "GameLift.DescribeGameSessions",
} as const;
export type XAmzTargetDescribeGameSessions =
  | (typeof XAmzTargetDescribeGameSessions)[keyof typeof XAmzTargetDescribeGameSessions]
  | (string & {});

export const xAmzTargetDescribeGameSessionsSchema: EnumSchema<XAmzTargetDescribeGameSessions> =
  s.enumOf<XAmzTargetDescribeGameSessions>(XAmzTargetDescribeGameSessions);
