import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeGameSessionDetails = {
  GameLiftDescribeGameSessionDetails: "GameLift.DescribeGameSessionDetails",
} as const;
export type XAmzTargetDescribeGameSessionDetails =
  | (typeof XAmzTargetDescribeGameSessionDetails)[keyof typeof XAmzTargetDescribeGameSessionDetails]
  | (string & {});

export const xAmzTargetDescribeGameSessionDetailsSchema: EnumSchema<XAmzTargetDescribeGameSessionDetails> =
  s.enumOf<XAmzTargetDescribeGameSessionDetails>(XAmzTargetDescribeGameSessionDetails);
