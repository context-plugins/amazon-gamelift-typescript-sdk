import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteContainerFleet = {
  GameLiftDeleteContainerFleet: "GameLift.DeleteContainerFleet",
} as const;
export type XAmzTargetDeleteContainerFleet =
  | (typeof XAmzTargetDeleteContainerFleet)[keyof typeof XAmzTargetDeleteContainerFleet]
  | (string & {});

export const xAmzTargetDeleteContainerFleetSchema: EnumSchema<XAmzTargetDeleteContainerFleet> =
  s.enumOf<XAmzTargetDeleteContainerFleet>(XAmzTargetDeleteContainerFleet);
