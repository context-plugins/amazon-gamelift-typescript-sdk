import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRuntimeConfiguration = {
  GameLiftDescribeRuntimeConfiguration: "GameLift.DescribeRuntimeConfiguration",
} as const;
export type XAmzTargetDescribeRuntimeConfiguration =
  | (typeof XAmzTargetDescribeRuntimeConfiguration)[keyof typeof XAmzTargetDescribeRuntimeConfiguration]
  | (string & {});

export const xAmzTargetDescribeRuntimeConfigurationSchema: EnumSchema<XAmzTargetDescribeRuntimeConfiguration> =
  s.enumOf<XAmzTargetDescribeRuntimeConfiguration>(XAmzTargetDescribeRuntimeConfiguration);
