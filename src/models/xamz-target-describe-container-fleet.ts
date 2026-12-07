import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeContainerFleet = {
  GameLiftDescribeContainerFleet: "GameLift.DescribeContainerFleet",
} as const;
export type XAmzTargetDescribeContainerFleet =
  | (typeof XAmzTargetDescribeContainerFleet)[keyof typeof XAmzTargetDescribeContainerFleet]
  | (string & {});

export const xAmzTargetDescribeContainerFleetSchema: EnumSchema<XAmzTargetDescribeContainerFleet> =
  s.enumOf<XAmzTargetDescribeContainerFleet>(XAmzTargetDescribeContainerFleet);
