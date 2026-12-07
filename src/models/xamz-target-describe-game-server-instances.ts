import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGameServerInstances = {
  GameLiftDescribeGameServerInstances: "GameLift.DescribeGameServerInstances",
} as const;
export type XAmzTargetDescribeGameServerInstances =
  | (typeof XAmzTargetDescribeGameServerInstances)[keyof typeof XAmzTargetDescribeGameServerInstances]
  | (string & {});

export const xAmzTargetDescribeGameServerInstancesSchema: EnumSchema<XAmzTargetDescribeGameServerInstances> =
  s.enumOf<XAmzTargetDescribeGameServerInstances>(XAmzTargetDescribeGameServerInstances);
