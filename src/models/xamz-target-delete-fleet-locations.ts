import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFleetLocations = {
  GameLiftDeleteFleetLocations: "GameLift.DeleteFleetLocations",
} as const;
export type XAmzTargetDeleteFleetLocations =
  | (typeof XAmzTargetDeleteFleetLocations)[keyof typeof XAmzTargetDeleteFleetLocations]
  | (string & {});

export const xAmzTargetDeleteFleetLocationsSchema: EnumSchema<XAmzTargetDeleteFleetLocations> =
  s.enumOf<XAmzTargetDeleteFleetLocations>(XAmzTargetDeleteFleetLocations);
