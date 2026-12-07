import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetLocationCapacity = {
  GameLiftDescribeFleetLocationCapacity: "GameLift.DescribeFleetLocationCapacity",
} as const;
export type XAmzTargetDescribeFleetLocationCapacity =
  | (typeof XAmzTargetDescribeFleetLocationCapacity)[keyof typeof XAmzTargetDescribeFleetLocationCapacity]
  | (string & {});

export const xAmzTargetDescribeFleetLocationCapacitySchema: EnumSchema<XAmzTargetDescribeFleetLocationCapacity> =
  s.enumOf<XAmzTargetDescribeFleetLocationCapacity>(XAmzTargetDescribeFleetLocationCapacity);
