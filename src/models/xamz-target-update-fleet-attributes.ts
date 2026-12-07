import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFleetAttributes = {
  GameLiftUpdateFleetAttributes: "GameLift.UpdateFleetAttributes",
} as const;
export type XAmzTargetUpdateFleetAttributes =
  | (typeof XAmzTargetUpdateFleetAttributes)[keyof typeof XAmzTargetUpdateFleetAttributes]
  | (string & {});

export const xAmzTargetUpdateFleetAttributesSchema: EnumSchema<XAmzTargetUpdateFleetAttributes> =
  s.enumOf<XAmzTargetUpdateFleetAttributes>(XAmzTargetUpdateFleetAttributes);
