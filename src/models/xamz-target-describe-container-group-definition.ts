import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeContainerGroupDefinition = {
  GameLiftDescribeContainerGroupDefinition: "GameLift.DescribeContainerGroupDefinition",
} as const;
export type XAmzTargetDescribeContainerGroupDefinition =
  | (typeof XAmzTargetDescribeContainerGroupDefinition)[keyof typeof XAmzTargetDescribeContainerGroupDefinition]
  | (string & {});

export const xAmzTargetDescribeContainerGroupDefinitionSchema: EnumSchema<XAmzTargetDescribeContainerGroupDefinition> =
  s.enumOf<XAmzTargetDescribeContainerGroupDefinition>(XAmzTargetDescribeContainerGroupDefinition);
