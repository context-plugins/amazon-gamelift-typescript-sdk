import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLocations = {
  GameLiftListLocations: "GameLift.ListLocations",
} as const;
export type XAmzTargetListLocations =
  | (typeof XAmzTargetListLocations)[keyof typeof XAmzTargetListLocations]
  | (string & {});

export const xAmzTargetListLocationsSchema: EnumSchema<XAmzTargetListLocations> =
  s.enumOf<XAmzTargetListLocations>(XAmzTargetListLocations);
