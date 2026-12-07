import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContainerGroupDefinition = {
  GameLiftDeleteContainerGroupDefinition: "GameLift.DeleteContainerGroupDefinition",
} as const;
export type XAmzTargetDeleteContainerGroupDefinition =
  | (typeof XAmzTargetDeleteContainerGroupDefinition)[keyof typeof XAmzTargetDeleteContainerGroupDefinition]
  | (string & {});

export const xAmzTargetDeleteContainerGroupDefinitionSchema: EnumSchema<XAmzTargetDeleteContainerGroupDefinition> =
  s.enumOf<XAmzTargetDeleteContainerGroupDefinition>(XAmzTargetDeleteContainerGroupDefinition);
