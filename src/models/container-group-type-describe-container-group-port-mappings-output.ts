import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of container group that was specified in the request. Valid values are GAME_SERVER or
 * PER_INSTANCE.
 */
export const ContainerGroupTypeDescribeContainerGroupPortMappingsOutput = {
  GameServer: "GAME_SERVER",
  PerInstance: "PER_INSTANCE",
} as const;
export type ContainerGroupTypeDescribeContainerGroupPortMappingsOutput =
  | (typeof ContainerGroupTypeDescribeContainerGroupPortMappingsOutput)[keyof typeof ContainerGroupTypeDescribeContainerGroupPortMappingsOutput]
  | (string & {});

export const containerGroupTypeDescribeContainerGroupPortMappingsOutputSchema: EnumSchema<ContainerGroupTypeDescribeContainerGroupPortMappingsOutput> =
  s.enumOf<ContainerGroupTypeDescribeContainerGroupPortMappingsOutput>(
    ContainerGroupTypeDescribeContainerGroupPortMappingsOutput,
  );
