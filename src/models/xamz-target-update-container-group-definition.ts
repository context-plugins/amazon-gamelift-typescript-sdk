import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContainerGroupDefinition = {
  GameLiftUpdateContainerGroupDefinition: "GameLift.UpdateContainerGroupDefinition",
} as const;
export type XAmzTargetUpdateContainerGroupDefinition =
  | (typeof XAmzTargetUpdateContainerGroupDefinition)[keyof typeof XAmzTargetUpdateContainerGroupDefinition]
  | (string & {});

export const xAmzTargetUpdateContainerGroupDefinitionSchema: EnumSchema<XAmzTargetUpdateContainerGroupDefinition> =
  s.enumOf<XAmzTargetUpdateContainerGroupDefinition>(XAmzTargetUpdateContainerGroupDefinition);
