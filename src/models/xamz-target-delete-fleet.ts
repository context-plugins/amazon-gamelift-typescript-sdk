import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFleet = {
  GameLiftDeleteFleet: "GameLift.DeleteFleet",
} as const;
export type XAmzTargetDeleteFleet =
  | (typeof XAmzTargetDeleteFleet)[keyof typeof XAmzTargetDeleteFleet]
  | (string & {});

export const xAmzTargetDeleteFleetSchema: EnumSchema<XAmzTargetDeleteFleet> =
  s.enumOf<XAmzTargetDeleteFleet>(XAmzTargetDeleteFleet);
