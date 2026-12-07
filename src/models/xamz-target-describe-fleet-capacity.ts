import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetCapacity = {
  GameLiftDescribeFleetCapacity: "GameLift.DescribeFleetCapacity",
} as const;
export type XAmzTargetDescribeFleetCapacity =
  | (typeof XAmzTargetDescribeFleetCapacity)[keyof typeof XAmzTargetDescribeFleetCapacity]
  | (string & {});

export const xAmzTargetDescribeFleetCapacitySchema: EnumSchema<XAmzTargetDescribeFleetCapacity> =
  s.enumOf<XAmzTargetDescribeFleetCapacity>(XAmzTargetDescribeFleetCapacity);
