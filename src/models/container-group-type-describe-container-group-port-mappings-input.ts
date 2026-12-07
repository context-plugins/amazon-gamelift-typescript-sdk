import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of container group to retrieve port mappings for. GAME_SERVER -- Get port mappings for a
 * game server container group. PER_INSTANCE -- Get port mappings for a per-instance container
 * group.
 */
export const ContainerGroupTypeDescribeContainerGroupPortMappingsInput = {
  GameServer: "GAME_SERVER",
  PerInstance: "PER_INSTANCE",
} as const;
export type ContainerGroupTypeDescribeContainerGroupPortMappingsInput =
  | (typeof ContainerGroupTypeDescribeContainerGroupPortMappingsInput)[keyof typeof ContainerGroupTypeDescribeContainerGroupPortMappingsInput]
  | (string & {});

export const containerGroupTypeDescribeContainerGroupPortMappingsInputSchema: EnumSchema<ContainerGroupTypeDescribeContainerGroupPortMappingsInput> =
  s.enumOf<ContainerGroupTypeDescribeContainerGroupPortMappingsInput>(
    ContainerGroupTypeDescribeContainerGroupPortMappingsInput,
  );
