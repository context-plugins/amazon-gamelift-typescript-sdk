import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateFleetLocations = {
  GameLiftCreateFleetLocations: "GameLift.CreateFleetLocations",
} as const;
export type XAmzTargetCreateFleetLocations =
  | (typeof XAmzTargetCreateFleetLocations)[keyof typeof XAmzTargetCreateFleetLocations]
  | (string & {});

export const xAmzTargetCreateFleetLocationsSchema: EnumSchema<XAmzTargetCreateFleetLocations> =
  s.enumOf<XAmzTargetCreateFleetLocations>(XAmzTargetCreateFleetLocations);
