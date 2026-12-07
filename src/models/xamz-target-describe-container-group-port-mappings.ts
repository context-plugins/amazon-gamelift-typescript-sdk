import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeContainerGroupPortMappings = {
  GameLiftDescribeContainerGroupPortMappings: "GameLift.DescribeContainerGroupPortMappings",
} as const;
export type XAmzTargetDescribeContainerGroupPortMappings =
  | (typeof XAmzTargetDescribeContainerGroupPortMappings)[keyof typeof XAmzTargetDescribeContainerGroupPortMappings]
  | (string & {});

export const xAmzTargetDescribeContainerGroupPortMappingsSchema: EnumSchema<XAmzTargetDescribeContainerGroupPortMappings> =
  s.enumOf<XAmzTargetDescribeContainerGroupPortMappings>(XAmzTargetDescribeContainerGroupPortMappings);
