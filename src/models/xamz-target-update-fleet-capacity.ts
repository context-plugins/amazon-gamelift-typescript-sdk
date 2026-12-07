import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFleetCapacity = {
  GameLiftUpdateFleetCapacity: "GameLift.UpdateFleetCapacity",
} as const;
export type XAmzTargetUpdateFleetCapacity =
  | (typeof XAmzTargetUpdateFleetCapacity)[keyof typeof XAmzTargetUpdateFleetCapacity]
  | (string & {});

export const xAmzTargetUpdateFleetCapacitySchema: EnumSchema<XAmzTargetUpdateFleetCapacity> =
  s.enumOf<XAmzTargetUpdateFleetCapacity>(XAmzTargetUpdateFleetCapacity);
