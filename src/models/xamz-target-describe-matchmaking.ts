import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMatchmaking = {
  GameLiftDescribeMatchmaking: "GameLift.DescribeMatchmaking",
} as const;
export type XAmzTargetDescribeMatchmaking =
  | (typeof XAmzTargetDescribeMatchmaking)[keyof typeof XAmzTargetDescribeMatchmaking]
  | (string & {});

export const xAmzTargetDescribeMatchmakingSchema: EnumSchema<XAmzTargetDescribeMatchmaking> =
  s.enumOf<XAmzTargetDescribeMatchmaking>(XAmzTargetDescribeMatchmaking);
