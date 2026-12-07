import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateFleetPortSettings = {
  GameLiftUpdateFleetPortSettings: "GameLift.UpdateFleetPortSettings",
} as const;
export type XAmzTargetUpdateFleetPortSettings =
  | (typeof XAmzTargetUpdateFleetPortSettings)[keyof typeof XAmzTargetUpdateFleetPortSettings]
  | (string & {});

export const xAmzTargetUpdateFleetPortSettingsSchema: EnumSchema<XAmzTargetUpdateFleetPortSettings> =
  s.enumOf<XAmzTargetUpdateFleetPortSettings>(XAmzTargetUpdateFleetPortSettings);
