import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePlayerSessions = {
  GameLiftDescribePlayerSessions: "GameLift.DescribePlayerSessions",
} as const;
export type XAmzTargetDescribePlayerSessions =
  | (typeof XAmzTargetDescribePlayerSessions)[keyof typeof XAmzTargetDescribePlayerSessions]
  | (string & {});

export const xAmzTargetDescribePlayerSessionsSchema: EnumSchema<XAmzTargetDescribePlayerSessions> =
  s.enumOf<XAmzTargetDescribePlayerSessions>(XAmzTargetDescribePlayerSessions);
