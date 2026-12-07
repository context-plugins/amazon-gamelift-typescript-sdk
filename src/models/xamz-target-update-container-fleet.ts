import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateContainerFleet = {
  GameLiftUpdateContainerFleet: "GameLift.UpdateContainerFleet",
} as const;
export type XAmzTargetUpdateContainerFleet =
  | (typeof XAmzTargetUpdateContainerFleet)[keyof typeof XAmzTargetUpdateContainerFleet]
  | (string & {});

export const xAmzTargetUpdateContainerFleetSchema: EnumSchema<XAmzTargetUpdateContainerFleet> =
  s.enumOf<XAmzTargetUpdateContainerFleet>(XAmzTargetUpdateContainerFleet);
