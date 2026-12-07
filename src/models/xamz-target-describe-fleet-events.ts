import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetEvents = {
  GameLiftDescribeFleetEvents: "GameLift.DescribeFleetEvents",
} as const;
export type XAmzTargetDescribeFleetEvents =
  | (typeof XAmzTargetDescribeFleetEvents)[keyof typeof XAmzTargetDescribeFleetEvents]
  | (string & {});

export const xAmzTargetDescribeFleetEventsSchema: EnumSchema<XAmzTargetDescribeFleetEvents> =
  s.enumOf<XAmzTargetDescribeFleetEvents>(XAmzTargetDescribeFleetEvents);
