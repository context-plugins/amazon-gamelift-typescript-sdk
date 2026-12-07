import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeInstances = {
  GameLiftDescribeInstances: "GameLift.DescribeInstances",
} as const;
export type XAmzTargetDescribeInstances =
  | (typeof XAmzTargetDescribeInstances)[keyof typeof XAmzTargetDescribeInstances]
  | (string & {});

export const xAmzTargetDescribeInstancesSchema: EnumSchema<XAmzTargetDescribeInstances> =
  s.enumOf<XAmzTargetDescribeInstances>(XAmzTargetDescribeInstances);
