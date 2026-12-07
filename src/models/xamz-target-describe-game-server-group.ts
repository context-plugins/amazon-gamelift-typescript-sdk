import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGameServerGroup = {
  GameLiftDescribeGameServerGroup: "GameLift.DescribeGameServerGroup",
} as const;
export type XAmzTargetDescribeGameServerGroup =
  | (typeof XAmzTargetDescribeGameServerGroup)[keyof typeof XAmzTargetDescribeGameServerGroup]
  | (string & {});

export const xAmzTargetDescribeGameServerGroupSchema: EnumSchema<XAmzTargetDescribeGameServerGroup> =
  s.enumOf<XAmzTargetDescribeGameServerGroup>(XAmzTargetDescribeGameServerGroup);
