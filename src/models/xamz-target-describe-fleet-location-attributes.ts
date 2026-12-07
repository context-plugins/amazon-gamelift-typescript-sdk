import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetLocationAttributes = {
  GameLiftDescribeFleetLocationAttributes: "GameLift.DescribeFleetLocationAttributes",
} as const;
export type XAmzTargetDescribeFleetLocationAttributes =
  | (typeof XAmzTargetDescribeFleetLocationAttributes)[keyof typeof XAmzTargetDescribeFleetLocationAttributes]
  | (string & {});

export const xAmzTargetDescribeFleetLocationAttributesSchema: EnumSchema<XAmzTargetDescribeFleetLocationAttributes> =
  s.enumOf<XAmzTargetDescribeFleetLocationAttributes>(XAmzTargetDescribeFleetLocationAttributes);
