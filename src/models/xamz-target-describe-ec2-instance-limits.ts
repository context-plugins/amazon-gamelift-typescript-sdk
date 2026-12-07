import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEc2InstanceLimits = {
  GameLiftDescribeEc2InstanceLimits: "GameLift.DescribeEC2InstanceLimits",
} as const;
export type XAmzTargetDescribeEc2InstanceLimits =
  | (typeof XAmzTargetDescribeEc2InstanceLimits)[keyof typeof XAmzTargetDescribeEc2InstanceLimits]
  | (string & {});

export const xAmzTargetDescribeEc2InstanceLimitsSchema: EnumSchema<XAmzTargetDescribeEc2InstanceLimits> =
  s.enumOf<XAmzTargetDescribeEc2InstanceLimits>(XAmzTargetDescribeEc2InstanceLimits);
