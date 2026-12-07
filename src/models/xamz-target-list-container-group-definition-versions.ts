import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContainerGroupDefinitionVersions = {
  GameLiftListContainerGroupDefinitionVersions: "GameLift.ListContainerGroupDefinitionVersions",
} as const;
export type XAmzTargetListContainerGroupDefinitionVersions =
  | (typeof XAmzTargetListContainerGroupDefinitionVersions)[keyof typeof XAmzTargetListContainerGroupDefinitionVersions]
  | (string & {});

export const xAmzTargetListContainerGroupDefinitionVersionsSchema: EnumSchema<XAmzTargetListContainerGroupDefinitionVersions> =
  s.enumOf<XAmzTargetListContainerGroupDefinitionVersions>(XAmzTargetListContainerGroupDefinitionVersions);
