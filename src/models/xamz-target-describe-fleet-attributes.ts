import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetAttributes = {
  GameLiftDescribeFleetAttributes: "GameLift.DescribeFleetAttributes",
} as const;
export type XAmzTargetDescribeFleetAttributes =
  | (typeof XAmzTargetDescribeFleetAttributes)[keyof typeof XAmzTargetDescribeFleetAttributes]
  | (string & {});

export const xAmzTargetDescribeFleetAttributesSchema: EnumSchema<XAmzTargetDescribeFleetAttributes> =
  s.enumOf<XAmzTargetDescribeFleetAttributes>(XAmzTargetDescribeFleetAttributes);
