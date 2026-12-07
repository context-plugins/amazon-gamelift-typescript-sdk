import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGameSessionPlacement = {
  GameLiftDescribeGameSessionPlacement: "GameLift.DescribeGameSessionPlacement",
} as const;
export type XAmzTargetDescribeGameSessionPlacement =
  | (typeof XAmzTargetDescribeGameSessionPlacement)[keyof typeof XAmzTargetDescribeGameSessionPlacement]
  | (string & {});

export const xAmzTargetDescribeGameSessionPlacementSchema: EnumSchema<XAmzTargetDescribeGameSessionPlacement> =
  s.enumOf<XAmzTargetDescribeGameSessionPlacement>(XAmzTargetDescribeGameSessionPlacement);
