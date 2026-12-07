import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of container group being defined. Container group type determines how Amazon GameLift
 * Servers deploys the container group on each fleet instance. Default value: GAME_SERVER
 */
export const ContainerGroupTypeCreateContainerGroupDefinitionInput = {
  GameServer: "GAME_SERVER",
  PerInstance: "PER_INSTANCE",
} as const;
export type ContainerGroupTypeCreateContainerGroupDefinitionInput =
  | (typeof ContainerGroupTypeCreateContainerGroupDefinitionInput)[keyof typeof ContainerGroupTypeCreateContainerGroupDefinitionInput]
  | (string & {});

export const containerGroupTypeCreateContainerGroupDefinitionInputSchema: EnumSchema<ContainerGroupTypeCreateContainerGroupDefinitionInput> =
  s.enumOf<ContainerGroupTypeCreateContainerGroupDefinitionInput>(
    ContainerGroupTypeCreateContainerGroupDefinitionInput,
  );
