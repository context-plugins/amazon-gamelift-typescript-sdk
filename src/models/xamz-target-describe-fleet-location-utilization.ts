import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetLocationUtilization = {
  GameLiftDescribeFleetLocationUtilization: "GameLift.DescribeFleetLocationUtilization",
} as const;
export type XAmzTargetDescribeFleetLocationUtilization =
  | (typeof XAmzTargetDescribeFleetLocationUtilization)[keyof typeof XAmzTargetDescribeFleetLocationUtilization]
  | (string & {});

export const xAmzTargetDescribeFleetLocationUtilizationSchema: EnumSchema<XAmzTargetDescribeFleetLocationUtilization> =
  s.enumOf<XAmzTargetDescribeFleetLocationUtilization>(XAmzTargetDescribeFleetLocationUtilization);
