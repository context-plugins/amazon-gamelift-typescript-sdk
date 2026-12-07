import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetDeployment = {
  GameLiftDescribeFleetDeployment: "GameLift.DescribeFleetDeployment",
} as const;
export type XAmzTargetDescribeFleetDeployment =
  | (typeof XAmzTargetDescribeFleetDeployment)[keyof typeof XAmzTargetDescribeFleetDeployment]
  | (string & {});

export const xAmzTargetDescribeFleetDeploymentSchema: EnumSchema<XAmzTargetDescribeFleetDeployment> =
  s.enumOf<XAmzTargetDescribeFleetDeployment>(XAmzTargetDescribeFleetDeployment);
