import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of container group. Container group type determines how Amazon GameLift Servers deploys
 * the container group on each fleet instance.
 */
export const ContainerGroupType = {
  GameServer: "GAME_SERVER",
  PerInstance: "PER_INSTANCE",
} as const;
export type ContainerGroupType = (typeof ContainerGroupType)[keyof typeof ContainerGroupType] | (string & {});

export const containerGroupTypeSchema: EnumSchema<ContainerGroupType> =
  s.enumOf<ContainerGroupType>(ContainerGroupType);
