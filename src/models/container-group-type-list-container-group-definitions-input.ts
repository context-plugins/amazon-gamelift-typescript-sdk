import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of container group to retrieve. Container group type determines how Amazon GameLift
 * Servers deploys the container group on each fleet instance.
 */
export const ContainerGroupTypeListContainerGroupDefinitionsInput = {
  GameServer: "GAME_SERVER",
  PerInstance: "PER_INSTANCE",
} as const;
export type ContainerGroupTypeListContainerGroupDefinitionsInput =
  | (typeof ContainerGroupTypeListContainerGroupDefinitionsInput)[keyof typeof ContainerGroupTypeListContainerGroupDefinitionsInput]
  | (string & {});

export const containerGroupTypeListContainerGroupDefinitionsInputSchema: EnumSchema<ContainerGroupTypeListContainerGroupDefinitionsInput> =
  s.enumOf<ContainerGroupTypeListContainerGroupDefinitionsInput>(
    ContainerGroupTypeListContainerGroupDefinitionsInput,
  );
