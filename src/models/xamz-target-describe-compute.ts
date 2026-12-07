import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCompute = {
  GameLiftDescribeCompute: "GameLift.DescribeCompute",
} as const;
export type XAmzTargetDescribeCompute =
  | (typeof XAmzTargetDescribeCompute)[keyof typeof XAmzTargetDescribeCompute]
  | (string & {});

export const xAmzTargetDescribeComputeSchema: EnumSchema<XAmzTargetDescribeCompute> =
  s.enumOf<XAmzTargetDescribeCompute>(XAmzTargetDescribeCompute);
