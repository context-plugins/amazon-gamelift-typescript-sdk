import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContainerGroupDefinitions = {
  GameLiftListContainerGroupDefinitions: "GameLift.ListContainerGroupDefinitions",
} as const;
export type XAmzTargetListContainerGroupDefinitions =
  | (typeof XAmzTargetListContainerGroupDefinitions)[keyof typeof XAmzTargetListContainerGroupDefinitions]
  | (string & {});

export const xAmzTargetListContainerGroupDefinitionsSchema: EnumSchema<XAmzTargetListContainerGroupDefinitions> =
  s.enumOf<XAmzTargetListContainerGroupDefinitions>(XAmzTargetListContainerGroupDefinitions);
