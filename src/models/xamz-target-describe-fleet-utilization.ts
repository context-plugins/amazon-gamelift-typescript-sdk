import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetUtilization = {
  GameLiftDescribeFleetUtilization: "GameLift.DescribeFleetUtilization",
} as const;
export type XAmzTargetDescribeFleetUtilization =
  | (typeof XAmzTargetDescribeFleetUtilization)[keyof typeof XAmzTargetDescribeFleetUtilization]
  | (string & {});

export const xAmzTargetDescribeFleetUtilizationSchema: EnumSchema<XAmzTargetDescribeFleetUtilization> =
  s.enumOf<XAmzTargetDescribeFleetUtilization>(XAmzTargetDescribeFleetUtilization);
