import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGameSessionQueues = {
  GameLiftDescribeGameSessionQueues: "GameLift.DescribeGameSessionQueues",
} as const;
export type XAmzTargetDescribeGameSessionQueues =
  | (typeof XAmzTargetDescribeGameSessionQueues)[keyof typeof XAmzTargetDescribeGameSessionQueues]
  | (string & {});

export const xAmzTargetDescribeGameSessionQueuesSchema: EnumSchema<XAmzTargetDescribeGameSessionQueues> =
  s.enumOf<XAmzTargetDescribeGameSessionQueues>(XAmzTargetDescribeGameSessionQueues);
