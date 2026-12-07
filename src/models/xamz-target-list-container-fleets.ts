import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContainerFleets = {
  GameLiftListContainerFleets: "GameLift.ListContainerFleets",
} as const;
export type XAmzTargetListContainerFleets =
  | (typeof XAmzTargetListContainerFleets)[keyof typeof XAmzTargetListContainerFleets]
  | (string & {});

export const xAmzTargetListContainerFleetsSchema: EnumSchema<XAmzTargetListContainerFleets> =
  s.enumOf<XAmzTargetListContainerFleets>(XAmzTargetListContainerFleets);
